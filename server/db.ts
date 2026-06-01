import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, newsletterSubscribers, InsertNewsletterSubscriber, careerApplications } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Newsletter subscriber helpers
export async function addNewsletterSubscriber(subscriber: InsertNewsletterSubscriber): Promise<{ success: boolean; message: string }> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot add subscriber: database not available");
    return { success: false, message: "Database not available" };
  }

  try {
    // Check if already subscribed
    const existing = await db.select().from(newsletterSubscribers)
      .where(eq(newsletterSubscribers.email, subscriber.email)).limit(1);

    if (existing.length > 0) {
      // Reactivate if previously unsubscribed
      if (existing[0].active === 0) {
        await db.update(newsletterSubscribers)
          .set({ active: 1, name: subscriber.name || existing[0].name })
          .where(eq(newsletterSubscribers.email, subscriber.email));
        return { success: true, message: "Welcome back! Your subscription has been reactivated." };
      }
      return { success: true, message: "You're already subscribed to our newsletter." };
    }

    await db.insert(newsletterSubscribers).values({
      email: subscriber.email,
      name: subscriber.name || null,
    });
    return { success: true, message: "Successfully subscribed to Icobo Group market insights!" };
  } catch (error) {
    console.error("[Database] Failed to add subscriber:", error);
    return { success: false, message: "Failed to subscribe. Please try again." };
  }
}

// Career application helpers
export async function submitCareerApplication(application: {
  fullName: string;
  email: string;
  phone?: string;
  position: string;
  department?: string;
  experience?: string;
  coverLetter?: string;
  resumeUrl?: string;
  linkedinUrl?: string;
}): Promise<{ success: boolean; message: string; id?: number }> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot submit application: database not available");
    return { success: false, message: "Database not available" };
  }

  try {
    const result = await db.insert(careerApplications).values({
      fullName: application.fullName,
      email: application.email,
      phone: application.phone || null,
      position: application.position,
      department: application.department || null,
      experience: application.experience || null,
      coverLetter: application.coverLetter || null,
      resumeUrl: application.resumeUrl || null,
      linkedinUrl: application.linkedinUrl || null,
    });
    return {
      success: true,
      message: "Your application has been submitted successfully! We'll be in touch soon.",
      id: Number(result[0].insertId),
    };
  } catch (error) {
    console.error("[Database] Failed to submit career application:", error);
    return { success: false, message: "Failed to submit application. Please try again." };
  }
}

export async function getCareerApplications() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(careerApplications).orderBy(desc(careerApplications.createdAt));
}
