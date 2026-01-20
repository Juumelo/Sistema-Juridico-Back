import { supabase  } from "../../config/supabase.js";
import { deleteBlob } from "../../config/blob.js";
import { AppError } from "../../errors/AppError.js";

interface RemoverDocumentoDTO {
  processoId: string;
  documentId: string;
  userId: string;
}

export class DocumentosService {
  static async remover(data: RemoverDocumentoDTO) {
    // 1. Buscar documento
    const { data: document, error } = await supabase
      .from("documents")
      .select("*")
      .eq("id", data.documentId)
      .eq("user_id", data.userId)
      .single();

    if (error || !document) {
    throw new AppError("Documento não encontrado", 404);
    }

    // 2. Deletar arquivo
    await deleteBlob(document.file_url);

    // 3. Deletar do banco
    const { error: deleteError } = await supabase
      .from("documents")
      .delete()
      .eq("id", data.documentId);

    if (deleteError) {
      throw new Error("Failed to delete document");
    }

    // 4. Registrar atividade
    await supabase.from("activities").insert({
      process_id: data.processoId,
      user_id: data.userId,
      activity_type: "document_removed",
      description: `Documento "${document.file_name}" removido`,
    });
  }
}
