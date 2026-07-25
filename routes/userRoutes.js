// All the URLs that start with /api/users are handled here.

const express = require("express");
const User = require("../models/User");
const { generateToken, protect } = require("../middleware/auth");

const router = express.Router();

// POST /api/users/register  -> create a new account
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Name, email and password are all required." });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "The password must have at least 6 characters." });
    }

    // Is this email already taken?
    const exists = await User.findOne({ email });
    if (exists) {
      return res
        .status(400)
        .json({ message: "An account already uses this email." });
    }

    // The password is hashed automatically by the model before saving.
    const user = await User.create({ name, email, password });

    // We send back the account info AND a fresh token, so the person is
    // logged in right away after signing up.
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// POST /api/users/login  -> log in an existing account
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    // We use the SAME message whether the email or the password is wrong.
    // This way, nobody can find out which emails have an account.
    if (!user || !(await user.matchPassword(password))) {
      return res
        .status(401)
        .json({ message: "Wrong email or password." });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET /api/users/profile  -> who am I?  (needs a valid token)
// "protect" runs first; if the token is good, req.user is ready.
router.get("/profile", protect, async (req, res) => {
  res.json({
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    isAdmin: req.user.isAdmin,
  });
});

module.exports = router;
