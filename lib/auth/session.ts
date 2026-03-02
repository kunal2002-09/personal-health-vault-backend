import { createHmac, timingSafeEqual } from "crypto";

const SESSION_COOKIE_NAME = "phv_session";
const DEFAULT_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export type SessionPayload = {
  userId: string;
  exp: number;
};

const getSecret = () => {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET is not set");
  }
  return secret;
};

export const createSessionToken = (userId: string, ttlSeconds = DEFAULT_TTL_SECONDS) => {
  const payload: SessionPayload = {
    userId,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const json = JSON.stringify(payload);
  const base = Buffer.from(json).toString("base64url");
  const sig = createHmac("sha256", getSecret()).update(base).digest("base64url");
  return `${base}.${sig}`;
};

export const verifySessionToken = (token?: string | null): SessionPayload | null => {
  if (!token) return null;
  const [base, sig] = token.split(".");
  if (!base || !sig) return null;
  const expected = createHmac("sha256", getSecret()).update(base).digest("base64url");
  const valid =
    expected.length === sig.length &&
    timingSafeEqual(Buffer.from(expected), Buffer.from(sig, "utf8"));
  if (!valid) return null;
  try {
    const payload = JSON.parse(Buffer.from(base, "base64url").toString("utf8")) as SessionPayload;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
};

export const SESSION_COOKIE = SESSION_COOKIE_NAME;
