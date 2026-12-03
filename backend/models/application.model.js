const mongoose = require("mongoose");

let applicationSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    companyName: {
      type: String,
      required: true,
    },
    jobTitle: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    jobUrl: {
      type: String,
    },
    applicationDate: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["applied", "interview", "offer", "rejected"],
      default: "applied",
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

let Application = mongoose.model("Application", applicationSchema);

module.exports = Application;
