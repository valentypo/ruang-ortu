import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  url: { type: String, required: true },
  thumbnail: { type: String, required: true},
  duration: { type: String, required: true },
  ageRange: { type: String , required: true},
  tags: [String],
  uploadedAt: { type: Date , required: true}
});

export default mongoose.model("Video", videoSchema);