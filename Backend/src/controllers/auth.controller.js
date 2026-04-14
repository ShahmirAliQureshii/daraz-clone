const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sellerModel = require("../models/seller.model");

const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    res.status(400).json({
      message: "Please provide all required fields",
    });
  }

  const isUserAlreadyExist = await userModel.findOne({ email });

  if (isUserAlreadyExist) {
    res.status(400).json({
      message: "User with this email already exists",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const user = await userModel.create({
      username,
      email,
      password: hashedPassword,
    });

    const token = await jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message || "Internal Server Error",
    });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({
      message: "Please provide all required fields",
    });
  }

  const user = await userModel.findOne({ email });

  if (!user) {
    res.status(400).json({
      message: "Invalid email or password",
    });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    res.status(400).json({
      message: "Invalid email or password",
    });
  }

  const token = await jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.cookie("token", token);

  res.status(200).json({
    message: "User logged in successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
};

const registerSeller = async (req, res) => {
  const { username, email, password, storeName, phoneNumber, cnic } = req.body;

  if (!username || !email || !password || !storeName || !phoneNumber || !cnic) {
    return res.status(400).json({
      message: "Please provide all required fields",
    });
  }

  const isUserAlreadyExist = await sellerModel.findOne({ email });

  if (isUserAlreadyExist) {
    return res.status(400).json({
      message: "User with this email already exists",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const user = await sellerModel.create({
      username,
      email,
      password: hashedPassword,
      storeName,
      phoneNumber,
      cnic,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
      message: "Seller registered successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        storeName: user.storeName,
        phoneNumber: user.phoneNumber,
        cnic: user.cnic,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({
        message: `Seller with this ${field} already exists`,
      });
    }
  }
};

const loginSeller = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Please provide all required fields",
    });
  }

  try {
    const user = await sellerModel.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
      message: "Seller logged in successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        storeName: user.storeName,
        phoneNumber: user.phoneNumber,
        cnic: user.cnic,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message || "Internal Server Error",
    });
  }
};

const logout = async (req, res) => {
  res.clearCookie("token");

  res.status(200).json({ message: "Logged out successfully" });
};

module.exports = {
  registerUser,
  loginUser,
  registerSeller,
  loginSeller,
  logout,
};
