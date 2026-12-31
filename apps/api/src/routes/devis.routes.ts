import { Router } from "express";
import {
  listDevisByDemandeHandler,
  createDevisHandler,
  updateDevisHandler,
  retirerDevisHandler,
  accepterDevisHandler,
} from "../controllers/devis.controller.js";

const router = Router({ mergeParams: true });

router.get("/", listDevisByDemandeHandler);
router.post("/", createDevisHandler);
router.patch("/:devisId", updateDevisHandler);
router.patch("/:devisId/retirer", retirerDevisHandler);
router.patch("/:devisId/accepter", accepterDevisHandler);

export default router;