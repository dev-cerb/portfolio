import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";

import { loginSchema, LoginType } from "../../schemas/loginSchema.js";

import loginController from "../../controllers/auth/loginController.js";
import authorizationMiddleware from "../../middlewares/authorizationMiddleware.js";
import logoutController from "../../controllers/auth/logoutController.js";

async function authRoutes(app: FastifyInstance) {
  app.post<{ Body: LoginType }>(
    "/login",
    {
      preValidation: async (req: FastifyRequest, res: FastifyReply) => {
        const result = loginSchema.safeParse(req.body);
        if (!result.success) {
          res.status(400).send(result.error.message);
          return;
        }
      },
    },
    loginController,
  );

  app.post(
    "/logout",
    { preHandler: authorizationMiddleware },
    logoutController,
  );
}

export default authRoutes;
