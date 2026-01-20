import { Router } from "express";
import { OfficesService } from "./offices.service.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { requireUser } from "../../middlewares/required-user.middleware.js";
import { getParam } from "../../utils/index.js";

const router = Router();
const service = new OfficesService();

/**
 * Criar escritório
 */
router.post(
  "/",
  authMiddleware,
  requireUser,
  async (req, res, next) => {
    try {
      const office = await service.createOffice(req.body, req.user.id);
      res.status(201).json(office);
    } catch (error) {
      next(error);
    }
  }
);

/**
 * Listar escritórios do usuário
 */
router.get("/", authMiddleware, async (req, res, next) => {
  try {
    const offices = await service.listOffices(req.user.id);
    res.json(offices);
  } catch (error) {
    next(error);
  }
});

/**
 * Buscar escritório por ID
 */
router.get("/:id", authMiddleware, async (req, res, next) => {
  try {
    const officeId = getParam(req.params.id, "id");
    const office = await service.getOfficeById(
      officeId,
      req.user?.id
    );

    res.json(office);
  } catch (error) {
    next(error);
  }
});

/**
 * Atualizar escritório
 */
router.put("/:id", authMiddleware, async (req, res, next) => {
  try {
    const officeId = getParam(req.params.id, "id");
    const office = await service.updateOffice(
      officeId,
      req.body,
      req.user?.id
    );

    res.json(office);
  } catch (error) {
    next(error);
  }
});

/**
 * Deletar escritório
 */
router.delete("/:id", authMiddleware, async (req, res, next) => {
  try {
    const officeId = getParam(req.params.id, "id");
    await service.deleteOffice(officeId, req.user?.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
