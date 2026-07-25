// Everything about the login token lives here.
//
// A JWT (JSON Web Token) is a small signed string. When a user logs in, we
// give them this string. On the next requests, the browser sends it back, and
// we can trust it because only our server knows the secret used to sign it.

const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Build a fresh token for a given user id. It expires after 30 days.
function generateToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
}

// A "middleware" is a function that runs BEFORE a protected route.
// Its job: check the token and, if it is valid, attach the user to req.user.
async function protect(req, res, next) {
  let token;

  // The browser sends the token like this:  Authorization: Bearer <token>
  const header = req.headers.authorization;

  if (header && header.startsWith("Bearer ")) {
    token = header.split(" ")[1]; // keep only the part after "Bearer "
  }

  if (!token) {
    return res
      .status(401)
      .json({ message: "Please log in to continue." });
  }

  try {
    // This checks the signature AND that the token is not expired.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // We load the user, but without the password field.
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "This account no longer exists." });
    }

    next(); // everything is fine, continue to the real route
  } catch (error) {
    res.status(401).json({ message: "Your session has expired. Please log in again." });
  }
}

// A second gate, used AFTER protect on admin-only routes.
// protect has already put the user on req.user; here we just check the flag.
function admin(req, res, next) {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(403).json({ message: "Admins only." });
  }
}

module.exports = { generateToken, protect, admin };
