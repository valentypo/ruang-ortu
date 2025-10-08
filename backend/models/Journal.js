import mongoose from "mongoose";

const journalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },
  content: { type: String, required: true },
  date: { type: Date, required: true },
  height: { type: Number, require: true },
  weight: { type: Number, required: true },
  age: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Journal", journalSchema);
