import express from "express";
import session from "express-session";
import cors from "cors";
import passport from "../config/passport.js";     
import authRoutes from "../routes/auth.routes.js"; 
import itemRoutes from "../routes/itemRoutes.js"; 
import contactRoutes from "../routes/contactRoutes.js";
import { SESSION_SECRET, CLIENT_ORIGIN } from "./constants.js";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app = express();

app.use(helmet()); 

app.use(cors({
  origin: CLIENT_ORIGIN,
  credentials: true,
}));

app.use(express.json());

app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { sameSite: "lax" }
}));

app.use(passport.initialize());
app.use(passport.session());


const contactLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 10,
  message: "Too many contact submissions from this IP, try again later."
});
app.use("/api/contact", contactLimiter);

const authLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 5,
  message: "Too many auth requests, please try again later."
});
app.use("/auth", authLimiter);

const itemLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 20,
  message: "Too many requests to items, please try again later."
});
app.use("/items", itemLimiter);

app.use("/auth", authRoutes);
app.use("/items", itemRoutes);
app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to the Server");
});

export default app;
