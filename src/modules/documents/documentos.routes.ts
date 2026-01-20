import { Router } from "express";
import { DocumentosController } from "../../controllers/documentos.controller.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";

const router = Router();

router.delete(
  "/:id/documents/:documentId",
  authMiddleware,
  DocumentosController.remover
);

export default router;
