import express from "express";
import mongoose from "mongoose";
import Inquiry from "../models/Inquiry.js";

const router = express.Router();

// save an inquiry
router.post("/", async (req, res, next) => {
  try {
    const { name, phone, message, propertyId } = req.body;
    const property = mongoose.isValidObjectId(propertyId) ? propertyId : null;
    const inquiry = await Inquiry.create({ name, phone, message, property });
    res.status(201).json(inquiry);
  } catch (err) {
    next(err);
  }
});

// list inquiries (for checking in Postman / browser)
router.get("/", async (req, res, next) => {
  try {
    res.json(await Inquiry.find().sort({ createdAt: -1 }).populate("property", "title"));
  } catch (err) {
    next(err);
  }
});

export default router;
