import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { metalPricesRouter } from "./routers/metalPrices";
import { exchangeRatesRouter } from "./routers/exchangeRates";
import { platformRouter } from "./routers/platform";
import { addNewsletterSubscriber, submitCareerApplication } from "./db";
import { notifyOwner } from "./_core/notification";
import { storagePut } from "./storage";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  metalPrices: metalPricesRouter,
  exchangeRates: exchangeRatesRouter,
  platform: platformRouter,

  newsletter: router({
    subscribe: publicProcedure
      .input(z.object({
        email: z.string().email("Please enter a valid email address"),
        name: z.string().max(255).optional(),
      }))
      .mutation(async ({ input }) => {
        const result = await addNewsletterSubscriber({
          email: input.email.toLowerCase().trim(),
          name: input.name?.trim() || null,
        });

        // Notify owner of new subscription
        if (result.success && result.message.includes("Successfully")) {
          notifyOwner({
            title: "New Newsletter Subscriber",
            content: `${input.name || "Someone"} (${input.email}) just subscribed to market insights.`,
          }).catch(() => {});
        }

        return result;
      }),
  }),

  careers: router({
    submit: publicProcedure
      .input(z.object({
        fullName: z.string().min(2, "Name must be at least 2 characters").max(255),
        email: z.string().email("Please enter a valid email address"),
        phone: z.string().max(50).optional(),
        position: z.string().min(2).max(255),
        department: z.string().max(100).optional(),
        experience: z.string().max(50).optional(),
        coverLetter: z.string().max(5000).optional(),
        resumeBase64: z.string().optional(),
        resumeFileName: z.string().optional(),
        linkedinUrl: z.string().url().optional().or(z.literal("")),
      }))
      .mutation(async ({ input }) => {
        let resumeUrl: string | undefined;

        // Upload resume to S3 if provided
        if (input.resumeBase64 && input.resumeFileName) {
          try {
            const buffer = Buffer.from(input.resumeBase64, "base64");
            const ext = input.resumeFileName.split(".").pop() || "pdf";
            const key = `careers/resumes/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
            const { url } = await storagePut(key, buffer, `application/${ext}`);
            resumeUrl = url;
          } catch (e) {
            console.error("[Careers] Failed to upload resume:", e);
          }
        }

        const result = await submitCareerApplication({
          fullName: input.fullName.trim(),
          email: input.email.toLowerCase().trim(),
          phone: input.phone?.trim(),
          position: input.position.trim(),
          department: input.department?.trim(),
          experience: input.experience?.trim(),
          coverLetter: input.coverLetter?.trim(),
          resumeUrl,
          linkedinUrl: input.linkedinUrl?.trim() || undefined,
        });

        // Notify owner of new application
        if (result.success) {
          notifyOwner({
            title: `New Career Application: ${input.position}`,
            content: `${input.fullName} (${input.email}) applied for ${input.position}${input.department ? ` in ${input.department}` : ""}. Experience: ${input.experience || "Not specified"}.`,
          }).catch(() => {});
        }

        return result;
      }),
  }),
});

export type AppRouter = typeof appRouter;
