import express from "express";
import Item from "../models/item.js";
import { isAuthenticated } from "../middleware/auth.js";
import validator from "validator";

const router = express.Router();

const sanitizeInput = (str, maxLength = 60) => {
  if (!str) return "";
  return validator.escape(str).slice(0, maxLength);
};

router.get("/", isAuthenticated, async (req, res) => {
  try {
    const items = await Item.find({ user: req.user._id });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/", isAuthenticated, async (req, res) => {
  try {
    let { userName, contact, social, relevancy } = req.body;

    if (!userName || !contact) {
      return res.status(400).json({ message: "User name and contact are required" });
    }

    userName = sanitizeInput(userName, 50);
    contact = sanitizeInput(contact, 30);
    social = sanitizeInput(social, 30);
    relevancy = sanitizeInput(relevancy, 30);

    const newItem = await Item.create({
      user: req.user._id,
      userName,
      contact,
      social,
      relevancy,
    });

    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/:id", isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    if (!validator.isMongoId(id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    let { userName, contact, social, relevancy } = req.body;
    const updateData = {};

    if (userName) updateData.userName = sanitizeInput(userName, 50);
    if (contact) updateData.contact = sanitizeInput(contact, 30);
    if (social) updateData.social = sanitizeInput(social, 30);
    if (relevancy) updateData.relevancy = sanitizeInput(relevancy, 30);

    const updatedItem = await Item.findOneAndUpdate(
      { _id: id, user: req.user._id },
      updateData,
      { new: true }
    );

    if (!updatedItem) return res.status(404).json({ message: "Item not found" });
    res.json(updatedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete("/:id", isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    if (!validator.isMongoId(id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const deletedItem = await Item.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!deletedItem) return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
