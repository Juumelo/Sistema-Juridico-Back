import { Request, Response } from "express";
import { DocumentosService } from "../modules/documents/documentos.service.js";

export class DocumentosController {
  static async remover(req: Request, res: Response) {
    const { id, documentId } = req.params;
    const user = req.user!;

    if (
      typeof id !== "string" ||
      typeof documentId !== "string"
    ) {
      return res.status(400).json({
        error: "Parâmetros inválidos",
      });
    }

    await DocumentosService.remover({
      processoId: id,
      documentId,
      userId: user.id,
    });

    return res.json({ success: true });
  }
}
