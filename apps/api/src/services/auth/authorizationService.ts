import { createHash } from "node:crypto";

import { db } from "../../prisma/db.js";

async function authorizationService(sessionCookie: string) {
  const sessionHash: string = createHash("sha256")
    .update(sessionCookie)
    .digest("hex");

  const session = await db.orm.public.Session.whereUnique({
    sessionHash: sessionHash,
  }).first();

  if (!session) {
    return false;
  }

  const now = new Date();

  if (now > session.expiresAt) {
    await db.orm.public.Session.where({
      id: session.id,
    }).delete();

    return false;
  }

  return true;
}

export default authorizationService;
