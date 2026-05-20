import pool from "../config/db.js";
import redisClient from "../config/redis.js";

export const createPost = async (req, res) => {
  try {
    console.log(req.user);
    console.log(req.file);
    console.log(req.body);

    const { caption } = req.body;

    const image_url = req.file.path;
    const public_id = req.file.filename;

    await pool.query(
      "INSERT INTO posts(user_id, caption, image_url, public_id) VALUES (?, ?, ?, ?)",
      [1, caption, image_url, public_id],
    );

    await redisClient.del("all_posts");

    res.status(201).json({
      success: true,
      message: "Post created",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getPosts = async (req, res) => {
  try {
    const cachedPosts = await redisClient.get("all_posts");

    if (cachedPosts) {
      return res.json(JSON.parse(cachedPosts));
    }

    const [posts] = await pool.query(`
      SELECT posts.*, users.username, users.profile_pic
      FROM posts
      JOIN users ON posts.user_id = users.id
      ORDER BY posts.created_at DESC
    `);

    await redisClient.set("all_posts", JSON.stringify(posts), {
      EX: 60,
    });

    res.json(posts);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
