import pool from "../config/db.js";

export const addComment = async (req, res) => {
  try {
    const { comment } = req.body;
    const { postId } = req.params;

    await pool.query(
      "INSERT INTO comments(user_id, post_id, comment) VALUES (?, ?, ?)",
      [req.user.id, postId, comment],
    );

    res.json({
      success: true,
      message: "Comment added",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
