import { Router } from "express";
import { DocumentosController } from "../controllers/documentos.controller.js";
import { auth } from "../middlewares/auth.middleware.js";

const processosRoutes = Router();

/**
 * DELETE /processos/:id/documents/:documentId
 * Remove um documento de um processo
 */
processosRoutes.delete(
  "/:id/documents/:documentId",
  auth,
  DocumentosController.remover
);

export { processosRoutes };
