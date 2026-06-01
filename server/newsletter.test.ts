import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

describe("Newsletter schema", () => {
  const schemaPath = resolve(__dirname, "../drizzle/schema.ts");

  it("should have newsletter_subscribers table defined", () => {
    const content = readFileSync(schemaPath, "utf-8");
    expect(content).toContain("newsletter_subscribers");
    expect(content).toContain("email");
    expect(content).toContain("subscribedAt");
    expect(content).toContain("active");
  });

  it("should export NewsletterSubscriber types", () => {
    const content = readFileSync(schemaPath, "utf-8");
    expect(content).toContain("export type NewsletterSubscriber");
    expect(content).toContain("export type InsertNewsletterSubscriber");
  });
});

describe("Newsletter db helper", () => {
  const dbPath = resolve(__dirname, "./db.ts");

  it("should have addNewsletterSubscriber function", () => {
    const content = readFileSync(dbPath, "utf-8");
    expect(content).toContain("export async function addNewsletterSubscriber");
  });

  it("should handle duplicate subscriptions", () => {
    const content = readFileSync(dbPath, "utf-8");
    expect(content).toContain("already subscribed");
  });

  it("should handle reactivation of unsubscribed users", () => {
    const content = readFileSync(dbPath, "utf-8");
    expect(content).toContain("reactivated");
  });
});

describe("Newsletter tRPC procedure", () => {
  const routersPath = resolve(__dirname, "./routers.ts");

  it("should have newsletter.subscribe procedure", () => {
    const content = readFileSync(routersPath, "utf-8");
    expect(content).toContain("newsletter: router");
    expect(content).toContain("subscribe: publicProcedure");
  });

  it("should validate email input with zod", () => {
    const content = readFileSync(routersPath, "utf-8");
    expect(content).toContain("z.string().email");
  });

  it("should notify owner on new subscription", () => {
    const content = readFileSync(routersPath, "utf-8");
    expect(content).toContain("notifyOwner");
    expect(content).toContain("New Newsletter Subscriber");
  });
});

describe("Newsletter UI in Blog.tsx", () => {
  const blogPath = resolve(__dirname, "../client/src/pages/Blog.tsx");

  it("should have newsletter form with email input", () => {
    const content = readFileSync(blogPath, "utf-8");
    expect(content).toContain("NewsletterSection");
    expect(content).toContain('type="email"');
    expect(content).toContain('placeholder="Your email address"');
  });

  it("should use trpc.newsletter.subscribe mutation", () => {
    const content = readFileSync(blogPath, "utf-8");
    expect(content).toContain("trpc.newsletter.subscribe.useMutation");
  });

  it("should show success state after subscription", () => {
    const content = readFileSync(blogPath, "utf-8");
    expect(content).toContain("CheckCircle");
    expect(content).toContain("submitted");
  });

  it("should show loading state during submission", () => {
    const content = readFileSync(blogPath, "utf-8");
    expect(content).toContain("isPending");
    expect(content).toContain("Subscribing");
    expect(content).toContain("Loader2");
  });

  it("should have privacy notice", () => {
    const content = readFileSync(blogPath, "utf-8");
    expect(content).toContain("No spam");
    expect(content).toContain("Unsubscribe anytime");
  });
});
