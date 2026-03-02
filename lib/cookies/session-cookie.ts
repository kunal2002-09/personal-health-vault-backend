import { cookies } from "next/headers";
import { SESSION_COOKIE } from "../auth/session";

const isProd = process.env.NODE_ENV === "production";

export const setSessionCookie = (token: string) => {
  cookies().set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
};

export const clearSessionCookie = () => {
  cookies().delete(SESSION_COOKIE);
};

export const getSessionCookie = () => cookies().get(SESSION_COOKIE)?.value;
