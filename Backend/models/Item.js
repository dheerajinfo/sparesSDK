import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, 
  userName: { type: String, required: true },
  contact: { type: String },
  social: { type: String },
  relevancy: { type: String },
}, { timestamps: true });

const Item = mongoose.model("Item", itemSchema);
export default Item;
