import { Router } from "express";
import * as tagController from "./tagsController";

import { authenticateToken, validateRequest } from "../../../shared/middleware";
import { createTagSchema, validateTagsSchema } from "./validation";

const router = Router();

// All routes required authentication
router.use(authenticateToken);

// Tags Crud Operations
router.post("/", validateRequest(createTagSchema), tagController.createTag);
router.get("/", tagController.getTags);
router.post(
  "/:tagId",
  validateRequest(validateTagsSchema),
  tagController.validateTags
);

export default router;
