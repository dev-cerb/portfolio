import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import authorizationMiddleware from "../../middlewares/authorizationMiddleware.js";
import createTagController from "../../controllers/tags/createTagController.js";
import { tagSchema, type TagType } from "../../schemas/tagSchema.js";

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
}

export default tagRoutes;
