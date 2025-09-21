import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: false, 
      unique: true,
      sparse: true, 
    },

    password: {
      type: String,
      required: false, 
    },

    avatar: {
      type: String,
    },

    provider: {
      type: String,
      enum: ["local", "google", "linkedin", "github", "instagram"],
      default: "local",
    },

    providerId: {
      type: String, 
    },

    providers: [
      {
        provider: { type: String },
        providerId: { type: String },
      },
    ],
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password") || !this.password) {
    return next();
  }
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

userSchema.methods.isValidPassword = async function (password) {
  try {
    if (!this.password) return false; 
    return await bcrypt.compare(password, this.password);
  } catch (error) {
    throw error;
  }
};

const User = mongoose.model("User", userSchema);

export default User;
