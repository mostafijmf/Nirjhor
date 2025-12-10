import { Schema, Types, model, models } from "mongoose";
import { ICategory } from "../types";

const categorySchema = new Schema<ICategory>(
  {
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
      type: Types.ObjectId,
      default: null
    }
  },
  { timestamps: true }
);

const Category = models.Category || model("Category", categorySchema);

export default Category;
