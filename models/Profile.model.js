const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
    preferences: {
      type: [String],
      default: [],
    },
    history: [
      {
        book: { type: String, required: true },
        rating: { type: Number, min: 1, max: 5 },
        comment: { type: String },
        readAt: { type: Date, default: Date.now },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Profile = mongoose.model("Profile", profileSchema);

module.exports = Profile;
