import { Router } from "express";
import {
  createNote,
  deleteNote,
  getAllNotes,
  getNoteById,
} from "../controllers/notes";

const router = Router();

router.get("/", getAllNotes);
router.get("/:id", getNoteById);
router.post("/", createNote);
// router.put("/:id", () => {});
router.delete("/:id", deleteNote);

export default router;
