const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    price: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    images: {
      type: [
        {
          type: String,
          required: true,
        },
      ],
      validate: {
        validator: function (v) {
          return Array.isArray(v) && v.length >= 1 && v.length <= 6;
        },
        message: "Must contain between 1 and 6 images",
      },
      required: [true, "At least one image is required"],
    },
    options: {
      type: [
        {
          type: String,
          maxlength: 12,
          trim: true,
        },
      ],
      validate: {
        validator: function (v) {
          return Array.isArray(v) && v.length >= 1 && v.length <= 6;
        },
        message: "Options must contain between 1 and 6 items",
      },
      required: [true, "At least one option is required"],
    },
    reviews: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "review",
      },
    ],
    averageRating: {
      type: Number,
      default: 0,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "seller",
      required: true,
    },
  },
  { timestamps: true },
);

const productModel = mongoose.model("product", productSchema);

module.exports = productModel;
