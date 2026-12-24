import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true, minlength: [5, "Title must be at least 5 characters"] },
    type: { type: String, required: true, enum: ["House", "Flat"] },
    purpose: { type: String, required: true, enum: ["Sale", "Rent"] },
    city: { type: String, required: [true, "City is required"], trim: true },
    area: { type: String, trim: true, default: "" },
    price: { type: Number, required: [true, "Price is required"], min: [1, "Price must be greater than 0"] },
    beds: { type: Number, default: 0, min: 0 },
    baths: { type: Number, default: 0, min: 0 },
    image: { type: String, default: "/images/p1.jpg" },
    agent: { type: String, required: [true, "Agent name is required"], trim: true },
    phone: { type: String, required: [true, "Phone is required"], trim: true },
    desc: { type: String, required: true, minlength: [20, "Description must be at least 20 characters"] },
  },
  { timestamps: true }
);

// send "id" (a string) to the frontend instead of "_id" and "__v"
propertySchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => {
    delete ret._id;
    return ret;
  },
});

export default mongoose.model("Property", propertySchema);
