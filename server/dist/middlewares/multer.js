"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.mediaProcessByMulter = void 0;
const multer_1 = __importDefault(require("multer"));
// max size in bytes
const MAX_IMAGE_SIZE = 1 * 1024 * 1024; // 1MB
const MAX_VIDEO_SIZE = 2 * 1024 * 1024; // 2MB
// allowed mimetypes
const ALLOWED_IMAGE_TYPES = ['image/jpg', 'image/jpeg', 'image/png', 'image/svg+xml'];
const ALLOWED_VIDEO_TYPES = ['video/mp4'];
const storage = multer_1.default.memoryStorage();
const fileFilter = (req, file, cb) => {
    // Check if it's image or video
    if (ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
        if (file.size > MAX_IMAGE_SIZE)
            return cb(new Error("Image size exceeds 1MB"));
        return cb(null, true);
    }
    ;
    if (ALLOWED_VIDEO_TYPES.includes(file.mimetype)) {
        if (file.size > MAX_VIDEO_SIZE)
            return cb(new Error("Video size exceeds 2MB"));
        return cb(null, true);
    }
    ;
    return cb(new Error("File type not allowed"));
};
exports.mediaProcessByMulter = (0, multer_1.default)({
    storage,
    limits: { fileSize: MAX_VIDEO_SIZE }, // max possible size (video)
    fileFilter
});
