import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import AuthRoutes from "./routes/auth.js";
import JournalRoutes from "./routes/journal.js";
import videoRoutes from "./routes/video.js";
import cors from "cors";

const app = express();
const port = 3000;
dotenv.config();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

//routes
app.use("/api/auth", AuthRoutes);
app.use("/api/journal", JournalRoutes);
app.use("/api/videos", videoRoutes);

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongodb Connected!");

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.log("MongoDb connection error: ", error.message);
    process.exit(1);
  }
};

startServer();
