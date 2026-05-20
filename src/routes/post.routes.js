import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { upload } from "../helper/upload.js";
import { likePost } from "../controller/like.controller.js";

import { createPost, getPosts } from "../controller/post.controller.js";

const router = express.Router();

router.post("/create", protect, upload.single("image"), createPost);
router.get("/all", getPosts);
router.post("/like/:postId", protect, likePost);

export default router;
