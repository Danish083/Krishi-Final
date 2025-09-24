import { Router } from "express";

import { validateCrop } from "../../Schema/crop.validation.js";

import { recommend } from "../controllers/crop.controller.js";

const router = Router();

router.post("/recommend", validateCrop, recommend);

export default router;
