import { Router } from "express";
import { DocumentosController } from "../../controllers/documentos.controller.js";
import { auth } from "../../middlewares/auth.middleware.js";

const router = Router();

router.delete(
  "/:id/documents/:documentId",
  auth,
  DocumentosController.remover
);

export default router;
