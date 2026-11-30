import { db } from "../../prisma/db.js";
import type { TagType } from "../../schemas/tagSchema.js";

async function createTagService(tagObject: TagType) {
  const tag = await db.orm.public.Tag.create({
    name: tagObject.name,
  });

  return tag;
}

export default createTagService;
