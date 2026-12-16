import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// AUTHENTICATION
export const islogin = (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized. Please login.",
    });
  }

  if (!process.env.jwt_secret) {
    return res.status(500).json({
      message: "Server authentication configuration error",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.jwt_secret);

    // Validate decoded information
    if (!decoded.id || !["admin", "vendor", "user"].includes(decoded.role)) {
      return res.status(401).json({
        message: "Invalid token payload",
      });
    }

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

// ADMIN AUTHORIZATION
export const isAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      message: "Please login first",
    });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Admin access denied",
    });
  }

  next();
};

// VENDOR AUTHORIZATION
export const isVendor = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      message: "Please login first",
    });
  }

  if (req.user.role !== "vendor") {
    return res.status(403).json({
      message: "Vendor access denied",
    });
  }

  next();
};

// CUSTOMER AUTHORIZATION
export const isUser = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      message: "Please login first",
    });
  }

  if (req.user.role !== "user") {
    return res.status(403).json({
      message: "Customer access denied",
    });
  }

  next();
};
