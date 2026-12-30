import { Router } from "express";
import {
  createDemandeHandler,
  listDemandesHandler,
  getDemandeByIdHandler,
  updateDemandeHandler,
  deleteDemandeHandler,
} from "../controllers/demandes.controller.js";

const router = Router();

router.post("/", createDemandeHandler);
router.get("/", listDemandesHandler);
router.get("/:id", getDemandeByIdHandler);
router.patch("/:id", updateDemandeHandler);
router.delete("/:id", deleteDemandeHandler);

export default router;
