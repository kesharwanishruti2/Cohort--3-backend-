import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    lastUpdate: {
      type: Date,
      default: Date.now,
    },
    lastMessage: {
      type: Date,
    },
  },
  { timestamps: { createdAt: "createdAt", updatedAt: false } },
);

export const Conversation = mongoose.model("Conversation", conversationSchema);
