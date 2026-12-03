import { FastifyReply, FastifyRequest } from "fastify";
import deleteTagService from "../../services/tags/deleteTagService.js";
import type { TagType } from "../../schemas/tagSchema.js";

async function deleteTagController(
  req: FastifyRequest<{ Body: TagType }>,
  res: FastifyReply,
) {
  const del = await deleteTagService(req.body);
  if (!del) {
    return res.status(400).send();
  }

  return res.status(200).send();
}

export default deleteTagController;
