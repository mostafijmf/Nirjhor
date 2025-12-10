import Category from "../models/categoryModel";
import { ExpressProps, ICategory } from "../types";
import { errorResponse, successResponse } from "./responseController";
import slugify from "slugify";

// POST: "/api/category" | Create category by admin
export const createCategory: ExpressProps = async (req, res, next) => {
  try {
    const body = req.body;
    // console.log(body);
    const slug = slugify(body?.name, { lower: true });

    const isExist = await Category.findOne({ slug });
    if (isExist) return errorResponse(res, {
      statusCode: 409,
      message: 'Category name and slug must be unique',
    });

    const result = await Category.create({
      ...body,
      slug: slug,
    });

    return successResponse(res, {
      statusCode: 201,
      message: `Category has been created successfully`,
      payload: result,
    });
  } catch (error) {
    next(error)
  }
};

// PATCH: "/api/category/:id" | update category by admin
export const updateCategoryById: ExpressProps = async (req, res, next) => {
  try {
    const id = req.params.id;
    const body = req.body;

    const category = await Category.findById(id);
    if (!category) return errorResponse(res, {
      statusCode: 404,
      message: 'Category does not exist',
    });

    const slug = body?.name ? slugify(body?.name, { lower: true }) : category?.slug;

    const result = await Category.findByIdAndUpdate(id, {
      ...body,
      slug: slug,
    });

    return successResponse(res, {
      statusCode: 200,
      message: `Category has been updated successfully`,
      payload: result,
    });
  } catch (error: any) {
    if (error?.code === 11000) {
      // const field = Object.keys(error.keyValue)[0];
      return errorResponse(res, {
        statusCode: 409,
        message: `Name or slug already exists.`,
      })
    }
    next(error)
  }
};

// DELETE: "/api/category/:id" | delete category by admin
export const deleteCategoryById: ExpressProps = async (req, res, next) => {
  try {
    const id = req.params.id;

    const category = await Category.findById(id);
    if (!category) return errorResponse(res, {
      statusCode: 404,
      message: 'Oops... the category not found',
    });

    await Category.findByIdAndDelete(id);

    return successResponse(res, {
      statusCode: 200,
      message: `Category has been deleted successfully`,
      payload: {},
    });

  } catch (error) {
    next(error)
  }
};

// GET: "/api/category" | Get all categories
export const getAllCategories: ExpressProps = async (req, res, next) => {
  try {
    const categories = await Category.find().lean();

    const categoryTree = await createCategoryTree(categories as any, null);

    return successResponse(res, {
      statusCode: 200,
      message: `Categories were returned successfully`,
      payload: { categories: categoryTree },
    });
  } catch (error) {
    next(error)
  }
};

// Function to convert flat list to tree structure
const createCategoryTree = async (categories: ICategory[], parentId: any = null) => {
  const categoryTree: any = await Promise.all(
    categories.filter(cat => (
      cat.parentCategory ? cat.parentCategory.toString() : null) === (parentId ? parentId.toString() : null)
    ).map(async (cat) => {
      return {
        ...cat,
        subCategory: await createCategoryTree(categories, cat?._id?.toString()),
      }
    })
  );

  return categoryTree;
};
