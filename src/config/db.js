import { config } from "dotenv";
config();
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const checkConnection = async () => {
  try {
    await pool.getConnection();
    console.log("DB Connected");
  } catch (error) {
    console.error("DB Connected", error);
  }
};

checkConnection();

export default pool;
