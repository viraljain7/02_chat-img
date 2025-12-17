import cloudinary from "../lib/cloudinary.js";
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
        _id: newUser._id,
        fullname: newUser.fullname,
        email: newUser.email,
        profilePic: newUser.profilePic,
      },
    });
  } catch (error) {
    console.error("Signup Error:", error.message);
    return res.status(500).json({
      message: "Internal server error in signup",
    });
  }
};
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    // 1️⃣ Validate input
    if (!email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
          return res.status(400).json({ message: "Invalid credentials" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
          return res.status(400).json({ message: "Invalid credentials" });
    }

    //  Generate token AFTER successful save
    generateTokenAndSetCookie(user._id, res);

    //  Send response (no password!)
    return res.status(201).json({
      success: true,
      user: {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
        profilePic: user.profilePic,
      },
    });
  } catch (error) {
    console.error("login Error:", error.message);
    return res.status(500).json({
      message: "Internal server error in login",
    });
  }
};
const logout = (req, res) => {
  try {
    res.cookie("jwt", "", { maxAge: "0" });
    return res.status(200).json({
      message: "logout successfully",
    });
  } catch (error) {
    console.error("logout Error:", error.message);
    return res.status(500).json({
      message: "Internal server error in logout",
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { profilePic } = req.body;
    const userId = req.user._id;

    if (!profilePic) {
      return res.status(400).json({
        message: "Profile Pic is required",
      });
    }

    const uploadRes = await cloudinary.uploader.upload(profilePic);
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        profilePic: uploadRes.secure_url,
      },
      { new: true },
    ).select("-password");

    return res.status(200).json(updatedUser);
  } catch (error) {
    console.error("updateProfile Error:", error.message);
    return res.status(500).json({
      message: "Internal server error in updateProfile",
    });
  }
};

const checkAuth = async (req, res) => {
  try {
    return res.status(200).json(req.user);
  } catch (error) {
    console.error("checkAuth Error:", error.message);
    return res.status(500).json({
      message: "Internal server error in checkAuth",
    });
  }
};

export { signup, login, logout, updateProfile, checkAuth };
