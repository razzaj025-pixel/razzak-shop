import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { createOrderRequest, listOrderRequests } from "./db";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_SECONDS,
  authenticateAdmin,
  getAdminSession,
  issueAdminSession,
  revokeAdminSession,
} from "./adminAuth";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";

const serviceIds = ["business", "shop", "landing", "portfolio"] as const;
const budgetIds = [
  "under-10000",
  "10000-30000",
  "over-30000",
  "discuss",
] as const;
const orderAttempts = new Map<string, { count: number; resetAt: number }>();
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(
  store: Map<string, { count: number; resetAt: number }>,
  key: string,
  max: number,
  windowMs: number
) {
  const now = Date.now();
  const existing = store.get(key);
  if (!existing || existing.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    if (store.size > 5000) {
      for (const [entryKey, entry] of store)
        if (entry.resetAt <= now) store.delete(entryKey);
    }
    return false;
  }
  existing.count += 1;
  return existing.count > max;
}

function requestKey(req: { ip?: string; socket: { remoteAddress?: string } }) {
  return req.ip || req.socket.remoteAddress || "unknown";
}

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  order: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().trim().min(2).max(100),
          contact: z.string().trim().min(5).max(190),
          service: z.enum(serviceIds),
          budget: z.enum(budgetIds).optional(),
          details: z.string().trim().min(10).max(3000),
          website: z.string().max(200).optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (input.website?.trim()) return { success: true } as const;
        if (
          isRateLimited(orderAttempts, requestKey(ctx.req), 6, 15 * 60 * 1000)
        ) {
          throw new TRPCError({
            code: "TOO_MANY_REQUESTS",
            message: "অনুগ্রহ করে কিছুক্ষণ পরে আবার চেষ্টা করুন।",
          });
        }
        try {
          await createOrderRequest({
            name: input.name,
            contact: input.contact,
            service: input.service,
            budget: input.budget ?? null,
            details: input.details,
            status: "new",
          });
        } catch {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "অনুরোধটি সংরক্ষণ করা যায়নি।",
          });
        }
        return { success: true } as const;
      }),
  }),
  admin: router({
    me: publicProcedure.query(async ({ ctx }) => {
      const session = await getAdminSession(ctx.req);
      return session
        ? { authenticated: true as const, email: session.admin.email }
        : { authenticated: false as const, email: null };
    }),
    login: publicProcedure
      .input(
        z.object({
          email: z.string().trim().email().max(320),
          password: z.string().min(1).max(200),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const key = requestKey(ctx.req);
        if (isRateLimited(loginAttempts, key, 5, 15 * 60 * 1000)) {
          throw new TRPCError({
            code: "TOO_MANY_REQUESTS",
            message: "অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।",
          });
        }
        let admin;
        try {
          admin = await authenticateAdmin(input.email, input.password);
        } catch {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "লগইন করা যাচ্ছে না। পরে আবার চেষ্টা করুন।",
          });
        }
        if (!admin)
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "ইমেইল বা পাসওয়ার্ড সঠিক নয়।",
          });
        loginAttempts.delete(key);
        let session;
        try {
          session = await issueAdminSession(admin.id);
        } catch {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "সেশন তৈরি করা যায়নি। পরে আবার চেষ্টা করুন।",
          });
        }
        ctx.res.cookie(ADMIN_SESSION_COOKIE, session.token, {
          httpOnly: true,
          secure: true,
          sameSite: "none",
          path: "/",
          maxAge: ADMIN_SESSION_SECONDS * 1000,
        });
        return { success: true as const };
      }),
    logout: publicProcedure.mutation(async ({ ctx }) => {
      await revokeAdminSession(ctx.req);
      ctx.res.clearCookie(ADMIN_SESSION_COOKIE, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        path: "/",
      });
      return { success: true as const };
    }),
    orders: publicProcedure.query(async ({ ctx }) => {
      const session = await getAdminSession(ctx.req);
      if (!session)
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "অ্যাডমিন লগইন প্রয়োজন।",
        });
      try {
        return await listOrderRequests(100);
      } catch {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "অর্ডার তালিকা লোড করা যায়নি।",
        });
      }
    }),
  }),
});

export type AppRouter = typeof appRouter;
