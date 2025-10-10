import mongoose from "mongoose";

const articleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  sourceUrl: { type: String, required: true },
  category: { type: String, required: true },
  readingTime: { type: String, required: true },
  uploadedAt: { type: Date, required: true}
});

export default mongoose.model("Article", articleSchema);