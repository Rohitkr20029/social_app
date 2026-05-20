import pool from "../config/db.js";
import bcrypt from "bcrypt";

export const registerService = async (username, email, password) => {
  const [existingUser] = await pool.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
  );

  if (existingUser.length > 0) {
    throw new Error("User already exists");
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const [result] = await pool.query(
    "INSERT INTO users(username, email, password) VALUES (?, ?, ?)",
    [username, email, hashPassword],
  );

  return result.insertId;
};

export const loginService = async (email, password) => {
  const [users] = await pool.query("SELECT * FROM users WHERE email = ?", [
    email,
  ]);

  if (users.length === 0) {
    throw new Error("Invalid credentials");
  }

  const user = users[0];

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  return user;
};
