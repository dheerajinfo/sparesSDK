import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as LinkedInStrategy } from "passport-linkedin-oauth2";
import { Strategy as GitHubStrategy } from "passport-github2";
import { Strategy as InstagramStrategy } from "passport-instagram";
import User from '../models/user.js';
import {
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_CALLBACK_URL,
  LINKEDIN_CLIENT_ID,
  LINKEDIN_CLIENT_SECRET,
  LINKEDIN_CALLBACK_URL,
  GITHUB_CLIENT_ID,
  GITHUB_CLIENT_SECRET,
  GITHUB_CALLBACK_URL,
  INSTAGRAM_CLIENT_ID,
  INSTAGRAM_CLIENT_SECRET,
  INSTAGRAM_CALLBACK_URL,
} from "../src/constants.js";

// Local Strategy
passport.use(new LocalStrategy(
  { usernameField: 'email' },
  async (email, password, done) => {
    try {
      const user = await User.findOne({ email });
      if (!user) return done(null, false, { message: 'Incorrect email.' });
      const isMatch = await user.isValidPassword(password);
      if (!isMatch) return done(null, false, { message: 'Incorrect password.' });
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  }
));

// Helper function to link or create users
async function findOrCreateUser(profile, provider, usernameField = "displayName", emailField = "emails") {
  let user = await User.findOne({ providerId: profile.id, provider });
  if (!user) {
    const email = profile[emailField]?.[0]?.value;
    const existingUser = email ? await User.findOne({ email }) : null;

    if (existingUser) {
      existingUser.provider = provider;
      existingUser.providerId = profile.id;
      await existingUser.save();
      user = existingUser;
    } else {
      user = await User.create({
        provider,
        providerId: profile.id,
        name: profile[usernameField] || profile.username || "No Name",
        email: email || undefined,
      });
    }
  }
  return user;
}

// Google
passport.use(new GoogleStrategy(
  {
    clientID: GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
    callbackURL: GOOGLE_CALLBACK_URL,
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      const user = await findOrCreateUser(profile, "google");
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  }
));

// LinkedIn
passport.use(new LinkedInStrategy(
  {
    clientID: LINKEDIN_CLIENT_ID,
    clientSecret: LINKEDIN_CLIENT_SECRET,
    callbackURL: LINKEDIN_CALLBACK_URL,
    scope: ["r_emailaddress", "r_liteprofile"],
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      const user = await findOrCreateUser(profile, "linkedin");
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  }
));

// GitHub
passport.use(new GitHubStrategy(
  {
    clientID: GITHUB_CLIENT_ID,
    clientSecret: GITHUB_CLIENT_SECRET,
    callbackURL: GITHUB_CALLBACK_URL,
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      const user = await findOrCreateUser(profile, "github", "username");
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  }
));

// Instagram
passport.use(new InstagramStrategy(
  {
    clientID: INSTAGRAM_CLIENT_ID,
    clientSecret: INSTAGRAM_CLIENT_SECRET,
    callbackURL: INSTAGRAM_CALLBACK_URL,
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      const user = await findOrCreateUser(profile, "instagram", "username", null);
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  }
));

// Serialize / Deserialize
passport.serializeUser((user, done) => done(null, user.id));

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

export default passport;
