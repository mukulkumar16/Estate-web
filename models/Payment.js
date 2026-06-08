const paymentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Property",
  },
  amount: Number,

  paymentStatus: {
    type: String,
    enum: ["pending", "completed"],
  },

  paymentMethod: {
    type: String,
    enum: ["card", "upi", "netbanking"],
  },

}, { timestamps: true });

export default mongoose.models.Payment || mongoose.model("Payment", paymentSchema);
