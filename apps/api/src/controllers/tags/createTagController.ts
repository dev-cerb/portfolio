import { FastifyReply, FastifyRequest } from "fastify";
import createTagService from "../../services/tags/createTagService.js";
import type { TagType } from "../../schemas/tagSchema.js";

async function createTagController(
  req: FastifyRequest<{ Body: TagType }>,
  res: FastifyReply,
) {
  const response = await createTagService(req.body);

  return res.status(201).send(response);
}

export default createTagController;
