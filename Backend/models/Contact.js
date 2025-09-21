import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  budget: { type: String, default: "$1000" },
  country: { type: String, default: "IN" },
  notes: { type: String, default: "" },
  agree: { type: Boolean, default: false },
}, { timestamps: true });

const Contact = mongoose.model("Contact", contactSchema);
export default Contact;
