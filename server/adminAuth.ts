import {
  createHash,
  randomBytes,
  scrypt as nodeScrypt,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import type { Request } from "express";
import { parse as parseCookie } from "cookie";
import {
  createAdminSession,
  createAdminUser,
  deleteAdminSessionByHash,
  getAdminSessionByHash,
  getAdminUserByEmail,
} from "./db";
import type { AdminUser } from "../drizzle/schema";

const scrypt = promisify(nodeScrypt) as (
  password: string | Buffer,
  salt: string | Buffer,
  keylen: number
) => Promise<Buffer>;
export const ADMIN_SESSION_COOKIE = "razzak_admin_session";
export const ADMIN_SESSION_SECONDS = 60 * 60 * 24;

type SessionDetails = { admin: AdminUser; token: string; expiresAt: Date };

function equalText(left: string, right: string): boolean {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function ensureAdminAccount() {
  const configuredEmail = process.env.ADMIN_LOGIN_EMAIL?.trim().toLowerCase();
  const configuredPassword = process.env.ADMIN_LOGIN_PASSWORD;
  if (!configuredEmail || !configuredPassword)
    throw new Error("Admin login is not configured");

  let admin = await getAdminUserByEmail(configuredEmail);
  if (admin) return admin;

  const passwordSalt = randomBytes(16).toString("hex");
  const passwordHash = (
    await scrypt(configuredPassword, passwordSalt, 64)
  ).toString("hex");
  try {
    admin = await createAdminUser({
      email: configuredEmail,
      passwordSalt,
      passwordHash,
    });
  } catch {
    // A simultaneous first login may have created the unique account already.
    admin = await getAdminUserByEmail(configuredEmail);
  }
  if (!admin) throw new Error("Admin account could not be initialized");
  return admin;
}

export async function authenticateAdmin(
  email: string,
  password: string
): Promise<AdminUser | null> {
  const admin = await ensureAdminAccount();
  if (!equalText(email.trim().toLowerCase(), admin.email)) return null;
  const candidateHash = await scrypt(password, admin.passwordSalt, 64);
  const storedHash = Buffer.from(admin.passwordHash, "hex");
  if (
    candidateHash.length !== storedHash.length ||
    !timingSafeEqual(candidateHash, storedHash)
  )
    return null;
  return admin;
}

export async function issueAdminSession(
  adminId: number
): Promise<SessionDetails> {
  const token = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const expiresAt = new Date(Date.now() + ADMIN_SESSION_SECONDS * 1000);
  await createAdminSession({ adminId, tokenHash, expiresAt });
  const admin = await ensureAdminAccount();
  return { admin, token, expiresAt };
}

function tokenHashFromRequest(req: Request): string | null {
  const raw = req.headers.cookie;
  if (!raw) return null;
  const token = parseCookie(raw)[ADMIN_SESSION_COOKIE];
  if (!token || token.length > 200) return null;
  return createHash("sha256").update(token).digest("hex");
}

export async function getAdminSession(req: Request) {
  const tokenHash = tokenHashFromRequest(req);
  if (!tokenHash) return null;
  const session = await getAdminSessionByHash(tokenHash);
  if (!session) return null;
  if (session.expiresAt.getTime() <= Date.now()) {
    await deleteAdminSessionByHash(tokenHash);
    return null;
  }
  const admin = await ensureAdminAccount();
  if (admin.id !== session.adminId) return null;
  return { admin, tokenHash };
}

export async function revokeAdminSession(req: Request) {
  const tokenHash = tokenHashFromRequest(req);
  if (tokenHash) await deleteAdminSessionByHash(tokenHash);
}
