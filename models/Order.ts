import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, match: /^[6-9]\d{9}$/ },
    flavour: {
      type: String,
      enum: ["Kala Khatta Kick", "Nimbu Masala Pop", "Jaljeera Jolt"],
      required: true,
    },
    quantity: { type: Number, min: 1, max: 50, required: true },
    status: { type: String, enum: ["new", "packed", "shipped"], default: "new" },
  },
  { timestamps: true }
);

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);