import generateTokenAndSetCookie from "../lib/utils.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

const signup = async (req, res) => {
  try {
    const { email, password, fullname } = req.body;

    // 1️⃣ Validate input
    if (!email || !password || !fullname) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    // 2️⃣ Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    // 3️⃣ Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4️⃣ Create user
    const newUser = await User.create({
      fullname,
      email,
      password: hashedPassword,
    });

    // 5️⃣ Generate token AFTER successful save
    generateTokenAndSetCookie(newUser._id, res);

    // 6️⃣ Send response (no password!)
    return res.status(201).json({
      success: true,
      user: {
        id: newUser._id,
        fullname: newUser.fullname,
        email: newUser.email,
        profilePic: newUser.profilePic,
      },
    });
  } catch (error) {
    console.error("Signup Error:", error.message);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
const login = (req, res) => {
  res.send("login API AUTH Server is running!");
};
const logout = (req, res) => {
  res.send("logout API AUTH Server is running!");
};

export { signup, login, logout };
