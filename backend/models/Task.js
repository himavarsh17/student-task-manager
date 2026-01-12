const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: { type: String, required: true },
    description: String,
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Low",
    },
    dueDate: String,
    completed: { type: Boolean, default: false },

    // 🔥 ORDER FIELD (IMPORTANT)
    order: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
