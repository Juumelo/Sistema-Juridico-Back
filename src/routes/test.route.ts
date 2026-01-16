// src/routes/test.routes.ts
import { Router } from "express";
import { supabase } from "../lib/supabase.js";

const router = Router();

router.get("/supabase-test", async (_, res, next) => {
  try {
    const { data, error } = await supabase.from("courts").select("*");

    if (error) throw error;

    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;
