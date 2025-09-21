import User from "../models/user.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !password) {
      return res.status(400).json({ message: "Name and password are required" });
    }

    if (email) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }
    }

    const user = new User({ name, email, password, provider: "local" });
    await user.save();

    req.login(user, (err) => {
      if (err) {
        return res.status(500).json({ message: "Registration successful, but login failed" });
      }
      return res.status(201).json({ message: "Registration successful", user });
    });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ message: "Registration failed", error: err.message });
  }
};

export const loginSuccess = (req, res) => {
  if (req.isAuthenticated()) {
    return res.json({ message: "Login successful", user: req.user });
  }
  res.status(401).json({ message: "Not authenticated" });
};

export const loginFailure = (req, res) => {
  res.status(401).json({ message: "Login failed" });
};

export const logout = (req, res) => {
  req.logout((err) => {
    if (err) return res.status(500).json({ message: "Logout failed" });
    res.json({ message: "Logout successful" });
  });
};
