import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoutes from "./routes/user.routes.js";
import messageRoutes from "./routes/message.routes.js";
import cors from "cors";
import cookieParser from "cookie-parser";
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use(cookieParser());
const port = process.env.PORT || 3000;
const DB_URI = process.env.MONGO_URI;
try {
  mongoose.connect(DB_URI);
  console.log("Connected to MongoDb");
} catch (error) {
  console.log(error);
}

app.get("/", (req, res) => {
  res.send("Hello world");
});

app.use("/api/user", userRoutes);
app.use("/api/message", messageRoutes);
app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
