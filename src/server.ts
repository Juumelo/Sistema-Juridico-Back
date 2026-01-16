import "dotenv/config"; // 👈 SEMPRE PRIMEIRA LINHA

console.log("ENV TEST:", {
  SUPABASE_URL: process.env.SUPABASE_URL,
  SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY?.slice(0, 10),
});

import express from "express";
import cors from "cors";

import { routes } from "./routes/index.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

// rota de saúde
app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

// rotas da aplicação
app.use(routes);

// middleware global de erro (sempre por último)
app.use(errorMiddleware);

app.listen(3333, () => {
  console.log("🚀 Backend rodando na porta 3333");
});
