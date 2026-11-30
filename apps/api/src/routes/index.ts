import type { FastifyInstance } from "fastify";
import authRoutes from "./auth/authRoutes.js";
import tagRoutes from "./tags/tagsRoutes.js";

async function routes(app: FastifyInstance) {
  app.register(authRoutes, { prefix: "/auth" });
  app.register(tagRoutes, { prefix: "/tags" });

  app.get("/health", async () => {
    return {
      status: "ok",
    };
  });
}

export default routes;
