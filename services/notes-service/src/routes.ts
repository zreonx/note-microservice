import Router from "express";
import * as noteController from "./notesController";
import { validateRequest, authenticateToken } from "../../../shared/middleware";
import { createNoteSchema, getNotesByUserSchema } from "./validation";

const router = Router();

// All routes required authentication
router.use(authenticateToken);

// Notes CRUD Operations
router.post("/", validateRequest(createNoteSchema), noteController.createNote);
router.get("/:noteId", noteController.getNoteById);
router.get("/", validateRequest(getNotesByUserSchema), noteController.getNotes);

export default router;
