"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const variantSchema = new mongoose_1.Schema({
    size: {
        type: String,
        required: [true, "Size is required"],
    },
    color: {
        type: String,
        required: [true, "Color is required"],
    },
    sku: {
        type: String,
        unique: true,
        required: [true, "SKU is required"],
    },
    stock: {
        type: Number,
        required: true,
        min: 0,
    },
    images: [{
            type: String,
            required: [true, "Product image is required"]
        }],
});
const productSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, "Product name is required"],
        unique: true,
        trim: true,
        minlength: [3, "Product name must be at least 3-120 characters long."],
        maxlength: [120, "Product name must be at least 3-120 characters long."],
    },
    category: {
        type: mongoose_1.Types.ObjectId,
        ref: 'Category',
        required: [true, "Category is required"],
        default: null,
    },
    slug: {
        type: String,
        required: [true, "Product slug is required"],
        lowercase: true,
        unique: true,
    },
    description: {
        type: String,
        required: [true, "Product description is required"],
        trim: true,
        minlength: [3, "Too sort!"],
        maxlength: [3000, "Description must be no longer than 3000 characters."],
    },
    variants: [variantSchema],
    price: {
        type: Number,
        required: [true, "Product price is required"],
        trim: true,
        min: [0, "Price must be greater than 0"],
    },
    discount: {
        type: Number,
        trim: true,
        default: 0,
        min: [0, "Discount number must be greater than 0"],
        max: [100, "Discount number must be less than 100"],
    },
    sold: {
        type: Number,
        default: 0,
    },
    tags: [
        {
            type: String,
            trim: true,
        },
    ],
    isActive: {
        type: Boolean,
        default: true,
    },
    brand: {
        type: String,
    },
    reviews: [{
            type: mongoose_1.Types.ObjectId,
            ref: 'Review',
        }],
}, { timestamps: true });
const Product = mongoose_1.models.Product || (0, mongoose_1.model)("Product", productSchema);
exports.default = Product;
