import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { tagSchema, type TagType } from "../../schemas/tagSchema.js";

import authorizationMiddleware from "../../middlewares/authorizationMiddleware.js";
import createTagController from "../../controllers/tags/createTagController.js";
import deleteTagController from "../../controllers/tags/deleteTagController";

async function tagRoutes(app: FastifyInstance) {
  app.post<{ Body: TagType }>(
    "/",
    {
      preValidation: (req: FastifyRequest, res: FastifyReply) => {
        const result = tagSchema.safeParse(req.body);
        if (!result.success) {
          res.status(400).send(result.error.message);
          return;
        }
      },
      preHandler: authorizationMiddleware,
    },
    createTagController,
  );

  app.delete<{ Body: TagType }>(
    "/",
    {
      preValidation: (req: FastifyRequest, res: FastifyReply) => {
        const result = tagSchema.safeParse(req.body);
        if (!result.success) {
          return res.status(400).send(result.error.message);
          return;
        }
      },
      preHandler: authorizationMiddleware,
    },
    deleteTagController,
  );
}

export default tagRoutes;
