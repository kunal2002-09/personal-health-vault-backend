import { userRepository } from "../repositories/userRepository";
import { hashPassword, verifyPassword } from "../../lib/auth/password";
import { createSessionToken } from "../../lib/auth/session";
import { setSessionCookie, clearSessionCookie } from "../../lib/cookies/session-cookie";

export const authService = {
  signUp: async (email: string, password: string) => {
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      throw new Error("Email already registered");
    }
    const passwordHash = await hashPassword(password);
    const user = await userRepository.create({ email, passwordHash });
    const token = createSessionToken(user.id);
    setSessionCookie(token);
    return user;
  },

  signIn: async (email: string, password: string) => {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new Error("Invalid credentials");
    }
    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      throw new Error("Invalid credentials");
    }
    const token = createSessionToken(user.id);
    setSessionCookie(token);
    return user;
  },

  signOut: async () => {
    clearSessionCookie();
  },
};
