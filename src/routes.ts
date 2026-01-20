import { Router } from "express";
import officesRoutes from "./modules/offices/offices.routes.js";

const router = Router();



router.use("/offices", officesRoutes);

export default router;
