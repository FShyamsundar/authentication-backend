import jwt from "jsonwebtoken";
import User from "../model/User.js";
import bcrypt from "bcryptjs";  

export const registerUser = async (req, res, next) => {
  try {
    const { username, email, password, gender } = req.body;
    
    // Input validation
    if (!username || !email || !password || !gender) {
      return res.status(400).json({
        status: "error",
        message: "All fields are required"
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        status: "error",
        message: "User already exists with this email"
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(Number(process.env.ENCRYPT_SALT_ROUNDS));
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Create new user
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      gender,
    });
    
    await newUser.save();
    
    // Return success response without password
    const { password: _, ...userWithoutPassword } = newUser.toObject();
    
    res.status(201).json({
      status: "success",
      message: "User registered successfully",
      data: userWithoutPassword
    });
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    // Input validation
    if (!email || !password) {
      return res.status(400).json({
        status: "error",
        message: "Email and password are required"
      });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        status: "error",
        message: "Invalid email or password"
      });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        status: "error",
        message: "Invalid email or password"
      });
    }

    // Generate JWT token with expiration
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(200).json({
      status: "success",
      message: "User logged in successfully",
      data: {
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          gender: user.gender
        },
        token: token
      }
    });
  } catch (error) {
    next(error);
  }
};
