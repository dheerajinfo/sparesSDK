import express from "express";
import Contact from "../models/Contact.js";
import validator from "validator";

const router = express.Router();

const sanitizeInput = (str, maxLength = 60) => {
  if (!str) return "";
  return validator.escape(str).slice(0, maxLength); 
};

router.post("/", async (req, res) => {
  try {
    let { name, email, budget, country, notes, agree } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    name = sanitizeInput(name, 50);
    email = validator.normalizeEmail(email); 
    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Invalid email address" });
    }

    budget = sanitizeInput(budget, 20);
    country = sanitizeInput(country, 20);
    notes = sanitizeInput(notes, 60);
    agree = Boolean(agree);

    const contact = new Contact({ name, email, budget, country, notes, agree });
    await contact.save();

    res.status(201).json({ message: "Contact submitted successfully", contact });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
