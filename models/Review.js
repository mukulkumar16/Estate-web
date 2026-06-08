import mongoose from "mongoose";
const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Property",
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
  },
  comment: String,
}, { timestamps: true });

export default mongoose.models.Review || mongoose.model("Review", reviewSchema);