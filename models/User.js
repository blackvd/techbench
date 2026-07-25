// One document = one customer account.

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // two accounts cannot share the same email
      lowercase: true, // "Jean@Mail.CI" is saved as "jean@mail.ci"
    },
    // We NEVER store the real password. We store a scrambled version (a hash).
    // Even we cannot read it back.
    password: {
      type: String,
      required: true,
    },
    // true only for shop staff. A normal customer stays false.
    // This is what unlocks the admin pages.
    isAdmin: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// This little function runs automatically JUST BEFORE a user is saved.
// It replaces the plain password by its hashed version.
userSchema.pre("save", async function () {
  // If the password did not change (e.g. the user edited only their name),
  // we do not hash it again.
  if (!this.isModified("password")) return;

  // "salt" adds randomness so two identical passwords get different hashes.
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// A helper we can call later: does this typed password match the stored hash?
userSchema.methods.matchPassword = async function (typedPassword) {
  return bcrypt.compare(typedPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
