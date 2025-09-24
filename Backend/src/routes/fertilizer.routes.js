import { Router } from "express";
import { validateFertilizer } from "../../Schema/fertilizer.validation.js";
import { recommend } from "../controllers/fertilizer.controller.js";

const router = Router();

router.post("/recommend", validateFertilizer, recommend);

export default router;
