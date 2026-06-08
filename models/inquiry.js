import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema({
  name: String,
  email: String,
  phone : Number,
  message: String,


}, { timestamps: true });

export default mongoose.models.Inquiry || mongoose.model("Inquiry", inquirySchema);
