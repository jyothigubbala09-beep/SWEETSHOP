import db from "../db/knex.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "SMS_Secret_Key_2026!";

/**
 * POST /api/auth/signup
 * Registers a new user and sends/prints a 6-digit OTP code
 */
export const signup = async (req, res) => {
  try {
    const { name, phone_number, email, password } = req.body;

    if (!name || !phone_number || !password) {
      return res.status(400).json({
        error: "Bad Request",
        message: "Missing required fields: name, phone_number, password"
      });
    }

    if (phone_number.length < 10) {
      return res.status(400).json({
        error: "Bad Request",
        message: "Phone number must be at least 10 characters long"
      });
    }

    // Check if user already exists
    const existingUser = await db("users")
      .where({ phone_number })
      .orWhere(function() {
        if (email) {
          this.where({ email });
        }
      })
      .first();

    const otpCode = String(Math.floor(100000 + Math.random() * 900000));
    const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 min expiry
    const hashedPassword = await bcrypt.hash(password, 10);

    if (existingUser) {
      if (existingUser.is_verified) {
        return res.status(400).json({
          error: "Bad Request",
          message: "User with this phone number or email is already registered and verified."
        });
      }

      // If user exists but is unverified, update details and generate new OTP
      await db("users")
        .where({ id: existingUser.id })
        .update({
          name,
          email: email || null,
          password: hashedPassword,
          otp_code: otpCode,
          otp_expires_at: otpExpiresAt
        });
      
      // Print OTP
      console.log(`\n==================================================`);
      console.log(`[SMS OTP SENT] Phone: ${phone_number} | OTP: ${otpCode}`);
      console.log(`==================================================\n`);

      return res.status(200).json({
        success: true,
        message: "Registration updated! OTP has been resent to your phone number.",
        phone_number
      });
    }

    // Generate unique ID
    const userId = `usr-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    await db("users").insert({
      id: userId,
      name,
      email: email || null,
      phone_number,
      password: hashedPassword,
      role: "User",
      is_verified: false,
      otp_code: otpCode,
      otp_expires_at: otpExpiresAt
    });

    // Print OTP
    console.log(`\n==================================================`);
    console.log(`[SMS OTP SENT] Phone: ${phone_number} | OTP: ${otpCode}`);
    console.log(`==================================================\n`);

    return res.status(201).json({
      success: true,
      message: "Registration successful! Please verify the 6-digit OTP sent to your phone number.",
      phone_number
    });

  } catch (error) {
    console.error("Error in auth signup:", error);
    return res.status(500).json({ error: "Internal Server Error", message: "Failed to sign up user" });
  }
};

/**
 * POST /api/auth/verify-otp
 * Confirms OTP code and issues JWT token
 */
export const verifyOtp = async (req, res) => {
  try {
    const { phone_number, otp_code } = req.body;

    if (!phone_number || !otp_code) {
      return res.status(400).json({
        error: "Bad Request",
        message: "Missing phone_number or otp_code"
      });
    }

    const user = await db("users").where({ phone_number }).first();
    if (!user) {
      return res.status(404).json({ error: "Not Found", message: "User not found" });
    }

    if (user.is_verified) {
      const token = jwt.sign({ id: user.id, email: user.email, name: user.name, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
      return res.status(200).json({
        success: true,
        message: "User is already verified.",
        token,
        user: { id: user.id, name: user.name, email: user.email, phone: user.phone_number, role: user.role }
      });
    }

    if (user.otp_code !== otp_code) {
      return res.status(400).json({ error: "Bad Request", message: "Invalid OTP code" });
    }

    const now = new Date().toISOString();
    if (user.otp_expires_at && user.otp_expires_at < now) {
      return res.status(400).json({ error: "Bad Request", message: "OTP has expired. Please sign up or login again to request a new code." });
    }

    // Set verified
    await db("users")
      .where({ id: user.id })
      .update({
        is_verified: true,
        otp_code: null,
        otp_expires_at: null
      });

    const token = jwt.sign({ id: user.id, email: user.email, name: user.name, role: user.role }, JWT_SECRET, { expiresIn: "7d" });

    return res.status(200).json({
      success: true,
      message: "Phone number verified successfully!",
      token,
      user: { id: user.id, name: user.name, email: user.email, phone: user.phone_number, role: user.role }
    });

  } catch (error) {
    console.error("Error in OTP verification:", error);
    return res.status(500).json({ error: "Internal Server Error", message: "Failed to verify OTP" });
  }
};

/**
 * POST /api/auth/login
 * Validates login credentials and yields JWT token
 */
export const login = async (req, res) => {
  try {
    const { emailOrPhone, password } = req.body;

    if (!emailOrPhone || !password) {
      return res.status(400).json({ error: "Bad Request", message: "Missing emailOrPhone or password" });
    }

    // Search by email or phone
    const user = await db("users")
      .where({ email: emailOrPhone })
      .orWhere({ phone_number: emailOrPhone })
      .first();

    if (!user) {
      return res.status(401).json({ error: "Unauthorized", message: "Invalid email/phone or password" });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: "Unauthorized", message: "Invalid email/phone or password" });
    }

    if (!user.is_verified) {
      // Generate new OTP
      const otpCode = String(Math.floor(100000 + Math.random() * 900000));
      const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

      await db("users")
        .where({ id: user.id })
        .update({
          otp_code: otpCode,
          otp_expires_at: otpExpiresAt
        });

      // Print OTP
      console.log(`\n==================================================`);
      console.log(`[SMS OTP SENT] Phone: ${user.phone_number} | OTP: ${otpCode}`);
      console.log(`==================================================\n`);

      return res.status(403).json({
        success: false,
        unverified: true,
        message: "Your phone number is unverified. We have sent a new OTP code to your phone.",
        phone_number: user.phone_number
      });
    }

    const token = jwt.sign({ id: user.id, email: user.email, name: user.name, role: user.role }, JWT_SECRET, { expiresIn: "7d" });

    return res.status(200).json({
      success: true,
      message: "Login successful!",
      token,
      user: { id: user.id, name: user.name, email: user.email, phone: user.phone_number, role: user.role }
    });

  } catch (error) {
    console.error("Error in auth login:", error);
    return res.status(500).json({ error: "Internal Server Error", message: "Failed to log in" });
  }
};

/**
 * GET /api/auth/users
 * Returns list of all users from database
 */
export const getAllUsers = async (req, res) => {
  try {
    const users = await db("users").select("id", "name", "email", "phone_number", "role", "is_verified");
    return res.status(200).json(users);
  } catch (error) {
    console.error("Error retrieving users:", error);
    return res.status(500).json({ error: "Internal Server Error", message: "Failed to retrieve user list" });
  }
};
