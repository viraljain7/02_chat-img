import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const protectRoute = async(req, res, next) => {
  try {
    // 1️⃣ Read token from cookies
    const token = req.cookies?.jwt;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized: No token provided",
      });
    }

    // 2️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
  if(!decoded){
    return res.status(401).json({
      message: "Unauthorized: Invalid token",
    });
  }

  const user=await User.findById(decoded.sub).select("-password");

  if(!user){
    return res.status(401).json({
      message: "User not found",
    });
  }
  req.user=user;

    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);

    return res.status(500).json({
      message: "Unauthorized: Invalid or expired token",
    });
  }
};

export default protectRoute;
