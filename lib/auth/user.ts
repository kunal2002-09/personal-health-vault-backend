import prisma from "../prisma";
import { getSessionCookie } from "../cookies/session-cookie";
import { verifySessionToken } from "./session";

export const getCurrentUser = async () => {
  const token = getSessionCookie();
  const session = verifySessionToken(token);
  if (!session) return null;
  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  if (!user) return null;
  return user;
};
