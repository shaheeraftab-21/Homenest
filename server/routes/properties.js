import express from "express";
import mongoose from "mongoose";
import Property from "../models/Property.js";

const router = express.Router();

// only these fields can be set from the request body
const FIELDS = ["title", "type", "purpose", "city", "area", "price", "beds", "baths", "image", "agent", "phone", "desc"];
function pick(body) {
  const data = {};
  FIELDS.forEach((f) => {
    if (body[f] !== undefined) data[f] = body[f];
  });
  return data;
}

function validId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: "Property not found" });
  }
  next();
}

// READ all (newest first)
router.get("/", async (req, res, next) => {
  try {
    const list = await Property.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    next(err);
  }
});

// READ one
router.get("/:id", validId, async (req, res, next) => {
  try {
    const p = await Property.findById(req.params.id);
    if (!p) return res.status(404).json({ message: "Property not found" });
    res.json(p);
  } catch (err) {
    next(err);
  }
});

// CREATE
router.post("/", async (req, res, next) => {
  try {
    const p = await Property.create(pick(req.body));
    res.status(201).json(p);
  } catch (err) {
    next(err);
  }
});

// UPDATE
router.put("/:id", validId, async (req, res, next) => {
  try {
    const p = await Property.findByIdAndUpdate(req.params.id, pick(req.body), {
      new: true,
      runValidators: true,
    });
    if (!p) return res.status(404).json({ message: "Property not found" });
    res.json(p);
  } catch (err) {
    next(err);
  }
});

// DELETE
router.delete("/:id", validId, async (req, res, next) => {
  try {
    const p = await Property.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ message: "Property not found" });
    res.json({ message: "Property deleted" });
  } catch (err) {
    next(err);
  }
});

export default router;
