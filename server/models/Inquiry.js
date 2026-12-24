import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    property: { type: mongoose.Schema.Types.ObjectId, ref: "Property", default: null },
  },
  { timestamps: true }
);

export default mongoose.model("Inquiry", inquirySchema);
