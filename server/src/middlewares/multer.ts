import { Request } from "express";
import multer, { FileFilterCallback } from "multer";

// max size in bytes
const MAX_IMAGE_SIZE = 1 * 1024 * 1024; // 1MB
const MAX_VIDEO_SIZE = 2 * 1024 * 1024; // 2MB

// allowed mimetypes
const ALLOWED_IMAGE_TYPES = ['image/jpg', 'image/jpeg', 'image/png', 'image/svg+xml'];
const ALLOWED_VIDEO_TYPES = ['video/mp4'];

const storage = multer.memoryStorage();

const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
  // Check if it's image or video
  if (ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
    if (file.size > MAX_IMAGE_SIZE) return cb(new Error("Image size exceeds 1MB"));
    return cb(null, true);
  };

  if (ALLOWED_VIDEO_TYPES.includes(file.mimetype)) {
    if (file.size > MAX_VIDEO_SIZE) return cb(new Error("Video size exceeds 2MB"));
    return cb(null, true);
  };

  return cb(new Error("File type not allowed"));
};

export const mediaProcessByMulter = multer({
  storage,
  limits: { fileSize: MAX_VIDEO_SIZE }, // max possible size (video)
  fileFilter
});
