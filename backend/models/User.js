import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    //for google logins/signups
    googleId: {
      type: String,
      unique: true,
      sparse: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    username: {
      type: String,
      required: true,
    },
    picture: {
      type: String,
    },

    // for future manual login
    password: {
      type: String,
      select: false,
    },

    likedPosts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Post" }],
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
