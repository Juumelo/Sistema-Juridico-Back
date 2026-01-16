import { Router } from "express";
import testRoutes from "./test.route.js";

export const routes = Router();

routes.use(testRoutes);
