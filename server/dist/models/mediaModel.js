"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mediaSchema = new mongoose_1.Schema({
    filename: {
        type: String,
        trim: true,
        default: null,
        minlength: [1, "Too sort"],
        maxlength: [120, "filename must be no longer than 120 characters"],
    },
    url: {
        type: String,
        trim: true,
        required: [true, "Media url is required"]
    },
    filepath: { type: String, default: null },
    format: { type: String, required: true },
    size: { type: Number, required: true }
}, { timestamps: true });
const Media = mongoose_1.models.Media || (0, mongoose_1.model)("Media", mediaSchema);
exports.default = Media;
