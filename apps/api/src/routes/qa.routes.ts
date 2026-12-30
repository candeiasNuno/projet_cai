import { Router } from "express";
import {
  listQuestionsByDemandeHandler,
  createQuestionHandler,
  repondreQuestionHandler,
} from "../controllers/qa.controller.js";

const router = Router({ mergeParams: true });

router.get("/", listQuestionsByDemandeHandler);
router.post("/", createQuestionHandler);
router.patch("/:questionId/reponse", repondreQuestionHandler);

export default router;