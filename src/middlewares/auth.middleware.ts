import { Request, Response, NextFunction } from "express";
import { supabase } from "../lib/supabase.js";

export async function auth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const token = authHeader.replace("Bearer ", "");

  const {
    data: { user },
  } = await supabase.auth.getUser(token);

  if (!user) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  req.user = user; // 👈 extensão do Request
  next();
}
