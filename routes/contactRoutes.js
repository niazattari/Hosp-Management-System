import express from "express";
import {
  createMessage,
  getMessages,
  deleteMessage
} from "../controllers/contactController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/", createMessage);
router.get("/", protect, adminOnly, getMessages);
router.delete("/:id", protect, adminOnly, deleteMessage);

export default router;
