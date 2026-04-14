const jwt = require("jsonwebtoken");
const sellerModel = require("../models/seller.model");
const userModel = require("../models/user.model");

const isSeller = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  const seller = await sellerModel.findById(decoded.id);

  if (!seller) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  if (!seller.cnic) {
    return res.status(401).json({
      message: "You Don't have permission to access this resource",
    });
  }

  req.seller = seller;

  next();
};

const isUser = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  const decoded = await jwt.verify(token, process.env.JWT_SECRET);

  const user = await userModel.findById(decoded.id);

  if (!user) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  req.user = user;

  next();
};

module.exports = {
  isSeller,
  isUser
};
