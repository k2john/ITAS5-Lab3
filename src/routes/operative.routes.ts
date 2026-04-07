import { Router } from "express";
import {
  authenticateOperative,
  recruitOperative
} from "../controllers/operative.controller";

const router = Router();

router.post("/recruit", recruitOperative);
router.post("/authenticate", authenticateOperative);

export default router;