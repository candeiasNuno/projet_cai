import { Router } from "express";
import {
  getReparateurProfileController,
  upSertRepaireProfileController,
} from "../controllers/reparateurs.controllers.js"; // adapte au nom exact de ton fichier

const router = Router();

router.get("/:id/reparateur", getReparateurProfileController);
router.put("/:id/reparateur", upSertRepaireProfileController);

export default router;
