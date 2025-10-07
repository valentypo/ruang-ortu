import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";

const app = express();
const port = 3000;
dotenv.config();

app.use(express.json());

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
