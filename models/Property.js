import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,

  type: {
    type: String,
    enum: ["apartment", "house", "villa", "plot"],
  },

  status: {
    type: String,
    enum: ["sale", "rent", "sold"],
    default: "sale",
  },

  bedrooms: Number,
  bathrooms: Number,
  area: Number,

  location: {
    address: String,
    city: String,
    state: String,
    country: String,
  },

  images: [String],
  amenities: [String],

  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

}, { timestamps: true });

export default mongoose.models.Property || mongoose.model("Property", propertySchema);