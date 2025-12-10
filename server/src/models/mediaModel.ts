import { Schema, Types, model, models } from "mongoose";
import { IMedia } from "../types";

const mediaSchema = new Schema<IMedia>(
  {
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
  },
  { timestamps: true }
);

const Media = models.Media || model("Media", mediaSchema);

export default Media;
