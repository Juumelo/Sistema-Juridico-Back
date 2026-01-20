import { Request, Response, NextFunction } from "express";
import { supabase } from "../config/supabase.js";

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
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

  req.user = {
    id: user.id,
    email: user.email
  };

  next();
}
