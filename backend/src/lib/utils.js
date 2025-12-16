import jwt from "jsonwebtoken";

const generateTokenAndSetCookie = (userId, res) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
  }

  const token = jwt.sign(
    { sub: userId },
    process.env.JWT_SECRET,
    {
      expiresIn:  "7d",
    }
  );

  res.cookie("jwt", token, {
    httpOnly: true,                 // ❌ JS can’t access
    secure: process.env.NODE_ENV === "production", // HTTPS only in prod
    sameSite: "strict",             // CSRF protection
    maxAge: 7*24* 60 * 60 * 1000,         // 7 Day
  });

  return token;
};

export default generateTokenAndSetCookie;
