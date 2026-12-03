import { db } from "../../prisma/db.js";
import type { TagType } from "../../schemas/tagSchema.js";

async function deleteTagService(tagObject: TagType) {
  const tag = await db.orm.public.Tag.where({
    name: tagObject.name,
  }).delete();

  return true;
}

export default deleteTagService;
