export const likePost = async (req, res) => {
  try {
    const { postId } = req.params;

    const [alreadyLiked] = await pool.query(
      "SELECT * FROM likes WHERE user_id = ? AND post_id = ?",
      [req.user.id, postId]
    );

    if (alreadyLiked.length > 0) {
      await pool.query(
        "DELETE FROM likes WHERE user_id = ? AND post_id = ?",
        [req.user.id, postId]
      );

      return res.json({
        success: true,
        message: "Post unliked",
      });
    }

    await pool.query(
      "INSERT INTO likes(user_id, post_id) VALUES (?, ?)",
      [req.user.id, postId]
    );

    res.json({
      success: true,
      message: "Post liked",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};