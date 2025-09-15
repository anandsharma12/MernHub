const jwt = require("jsonwebtoken");
const User = require("../models/user-model");

const authMiddleware = async (req, res, next) => {
  const token = req.header("Authorization");
  console.log("Received token header:", token);
  if (!token) {
    // If you attempt to use an expired token, you'll receive a "401 Unauthorized HTTP" response.
    res.status(401).json({ message: "Unauthorized HTTP, Token not provided" });
  }
  console.log("token from auth middleware", token);
  const jwtToken = token.replace("Bearer", "").trim();
  console.log("jwttoken", jwtToken);
  try {
    const isVerified = jwt.verify(jwtToken, process.env.JWT_SECRET_KEY);
    const userData = await User.findOne({ email: isVerified.email }).select({
      password: 0,
    });
    console.log("authmiddleware", userData);
    req.user = userData;
    req.token = token;
    req.userId = userData._id;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authMiddleware;
