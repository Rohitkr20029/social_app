import express, { urlencoded } from "express";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes.js";
import postRoutes from "./routes/post.routes.js";
import commentRoutes from "./routes/comment.routes.js";

const app = express();

app.use(urlencoded({ extended: true }));
app.use(express.json());
app.use(helmet());
app.use(morgan("dev"));
app.use(cookieParser());

app.use("/api/", authRoutes);
app.use("/api/", postRoutes);
app.use("/api/", commentRoutes);

app.get("/", (req, res) => {
  res.send("App is Working");
});

export default app;
