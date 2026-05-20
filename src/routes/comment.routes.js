import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { addComment } from "../controller/comment.controller.js";

const router = express.Router();

router.post("/comments", protect, addComment);

export default router;
