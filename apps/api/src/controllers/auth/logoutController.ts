import { FastifyReply, FastifyRequest } from "fastify";
import logoutService from "../../services/auth/logoutService.js";

async function logoutController(req: FastifyRequest, res: FastifyReply) {
  const sessionCookie = req.cookies.session;
  const logout = await logoutService(sessionCookie!);

  if (!logout) {
    return res.status(400).send({ message: "Session not found." });
  }

  res.clearCookie("session", { path: "/" });
  return res.status(200).send({ message: "Session ended." });
}

export default logoutController;
