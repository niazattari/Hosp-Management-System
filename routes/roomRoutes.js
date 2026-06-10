import express from "express";
import {
  createRoom,
  getRooms,
  updateRoom,
  deleteRoom
} from "../controllers/roomController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/", protect, adminOnly, createRoom);
router.get("/", getRooms);
router.put("/:id", protect, adminOnly, updateRoom);
router.delete("/:id", protect, adminOnly, deleteRoom);

export default router;
