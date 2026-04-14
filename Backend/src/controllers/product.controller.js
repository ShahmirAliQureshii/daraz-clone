const productModel = require("../models/product.model");
const reviewModel = require("../models/review.model");

const createProduct = async (req, res) => {
  const { title, description, price, category, images, options } = req.body;

  if (!title || !price || !category || !images || !options) {
    return res.status(400).json({
      message: "Please provide all required fields",
    });
  }

  const product = await productModel.create({
    title,
    description,
    price,
    category,
    images,
    options,
    seller: req.seller._id,
  });

  console.log("Sellers : ", req.seller);

  res.status(201).json({
    message: "Product created successfully",
    product,
  });
};

const getAllProducts = async (req, res) => {
  const products = await productModel.find();

  res.status(200).json({
    message: "Products fetched successfully",
    products,
  });
};

const getSellerProducts = async (req, res) => {
  const products = await productModel.find({ seller: req.seller._id });

  console.log(req.seller);

  if (products.length === 0) {
    return res.status(404).json({
      message: "No products found for this seller",
    });
  }

  res.status(200).json({
    message: "Products fetched successfully",
    products,
  });
};

const getProductById = async (req, res) => {
  const { id } = req.params;

  const product = await productModel
    .findById(id)
    .populate("seller", "storeName username");

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.status(200).json({
    message: "Product fetched successfully",
    product,
  });
};

const giveRating = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const { productId } = req.params;
    const userId = req.user._id;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        message: "Please provide a valid rating between 1 and 5",
      });
    }

    const reviewAlreadyExists = await reviewModel.findOne({
      user: userId,
      product: productId,
    });

    if (reviewAlreadyExists) {
      return res.status(400).json({
        message: "You have already reviewed this product",
      });
    }

    const review = await reviewModel.create({
      rating,
      comment,
      user: userId,
      product: productId,
    });

    const product = await productModel.findById(productId);

    product.reviews.push(review._id);

    const reviews = await reviewModel.find({ product: productId });

    const avg =
      reviews.length > 0
        ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
        : 0;

    product.averageRating = avg;

    await product.save();

    res.status(201).json({
      message: "Review added successfully",
      review,
    });
  } catch (err) {
    res.status(500).json({ message: `Server error: ${err}` });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getSellerProducts,
  getProductById,
  giveRating,
};
