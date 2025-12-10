"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const categorySchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, "Category name is required"],
        trim: true,
        minlength: [3, "Too sort"],
        maxlength: [31, "Name should be maximum 31 characters"],
    },
    slug: {
        type: String,
        required: [true, "Slug is missing."],
    },
    thumbnail: {
        type: String,
    },
    parentCategory: {
        type: mongoose_1.Types.ObjectId,
        default: null
    }
}, { timestamps: true });
const Category = mongoose_1.models.Category || (0, mongoose_1.model)("Category", categorySchema);
exports.default = Category;
