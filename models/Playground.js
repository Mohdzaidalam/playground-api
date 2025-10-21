const mongoose = require("mongoose");

const playgroundSchema = new mongoose.Schema(
  {
    playgroundName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, required: true },
    description: { type: String, required: true },
    openingAndClosingHours: { type: String, required: true },
    location: { type: String, required: true },
    facilities: {
      parking: { type: Boolean, default: false },
      waitingArea: { type: Boolean, default: false },
      toilet: { type: Boolean, default: false },
      drinks: { type: Boolean, default: false },
    },
    mainImage: { type: String }, // single image path
    images: [{ type: String }], // multiple image paths
  },
  { timestamps: true }
);

module.exports = mongoose.model("Playground", playgroundSchema);
