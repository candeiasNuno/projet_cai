import { Router } from "express";
import {
  listUsersController,
  setUserActiveController,
} from "../controllers/admins.controllers.js";

const router = Router();

router.get("/users", listUsersController);
router.patch("/users/:id/actif", setUserActiveController);

export default router;
