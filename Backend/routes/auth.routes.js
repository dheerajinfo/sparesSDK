import { Router } from "express";
import passport from "../config/passport.js";
import { register, loginSuccess, loginFailure, logout } from "../controllers/auth.controller.js";
import validator from "validator";

const router = Router();

const sanitizeInput = (str, maxLength = 50) => {
  if (!str) return "";
  return validator.escape(str).slice(0, maxLength); 
};

router.post("/register", async (req, res, next) => {
  try {
    let { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    name = sanitizeInput(name, 30);
    email = validator.normalizeEmail(email); 
    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Invalid email address" });
    }

    password = sanitizeInput(password, 20);
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    req.body = { name, email, password };
    await register(req, res, next);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).json({ success: false, message: info?.message || "Login failed" });
    }
    req.login(user, (err) => {
      if (err) return next(err);
      return res.json({ success: true, message: "Login successful", user });
    });
  })(req, res, next);
});

router.get("/profile", (req, res) => {
  if (req.isAuthenticated()) {
    res.json({ user: req.user });
  } else {
    res.status(401).send("Unauthorized");
  }
});

router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));
router.get("/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  (req, res) => res.redirect("http://localhost:5173/dashboard")
);

router.get("/linkedin", passport.authenticate("linkedin"));
router.get("/linkedin/callback",
  passport.authenticate("linkedin", { failureRedirect: "/login" }),
  (req, res) => res.redirect("http://localhost:5173/dashboard")
);

router.get("/github", passport.authenticate("github", { scope: ["user:email"] }));
router.get("/github/callback",
  passport.authenticate("github", { failureRedirect: "/login" }),
  (req, res) => res.redirect("http://localhost:5173/dashboard")
);

router.get("/instagram", passport.authenticate("instagram"));
router.get("/instagram/callback",
  passport.authenticate("instagram", { failureRedirect: "/login" }),
  (req, res) => res.redirect("http://localhost:5173/dashboard")
);

router.post("/logout", logout);

router.get("/success", loginSuccess);
router.get("/failure", loginFailure);

export default router;
