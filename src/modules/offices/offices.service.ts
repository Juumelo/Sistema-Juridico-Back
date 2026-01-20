import { supabase } from "../../config/supabase.js";
import { HttpError } from "../../errors/HttpError.js";

export class OfficesService {
  async createOffice(data: any, userId: string) {
    const { name, cnpj, phone } = data;

    const { data: office, error } = await supabase
      .from("offices")
      .insert({
        name,
        cnpj,
        phone,
        owner_id: userId,
      })
      .select()
      .single();

    if (error) {
      throw new HttpError(400, error.message);
    }

    return office;
  }

  async listOffices(userId: string) {
    const { data, error } = await supabase
      .from("offices")
      .select("*")
      .eq("owner_id", userId);

    if (error) {
      throw new HttpError(400, error.message);
    }

    return data;
  }

  async getOfficeById(officeId: string, userId: string) {
    const { data, error } = await supabase
      .from("offices")
      .select("*")
      .eq("id", officeId)
      .eq("owner_id", userId)
      .single();

    if (error || !data) {
      throw new HttpError(404, "Escritório não encontrado");
    }

    return data;
  }

  async updateOffice(
    officeId: string,
    data: any,
    userId: string
  ) {
    const { data: office, error } = await supabase
      .from("offices")
      .update(data)
      .eq("id", officeId)
      .eq("owner_id", userId)
      .select()
      .single();

    if (error) {
      throw new HttpError(400, error.message);
    }

    return office;
  }

  async deleteOffice(officeId: string, userId: string) {
    const { error } = await supabase
      .from("offices")
      .delete()
      .eq("id", officeId)
      .eq("owner_id", userId);

    if (error) {
      throw new HttpError(400, error.message);
    }
  }
}
