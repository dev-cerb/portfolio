import { FastifyRequest, FastifyReply } from "fastify";
import authorizationService from "../services/auth/authorizationService.js";

async function authorizationMiddleware(req: FastifyRequest, res: FastifyReply) {
  const session = req.cookies.session;

  if (!session) {
    return res.status(401).send();
  }

  const authorization = await authorizationService(session);

  if (!authorization) {
    return res.status(401).send();
  }
}

export default authorizationMiddleware;
