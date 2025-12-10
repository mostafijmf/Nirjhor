import createPagination from "../libs/pagination";
import Product from "../models/productModel";
import { ExpressProps } from "../types";
import { errorResponse, successResponse } from "./responseController";
import slugify from "slugify";

// POST: "/api/product" | Create product by admin
export const createProduct: ExpressProps = async (req, res, next) => {
  try {
    const body = req.body;
    const slug = slugify(body?.name, { lower: true });

    const isExist = await Product.findOne({ slug });
    if (isExist) return errorResponse(res, {
      statusCode: 409,
      message: 'Product name must be unique',
    });

    const result = await Product.create({
      ...body,
      slug: slug,
    });

    return successResponse(res, {
      statusCode: 201,
      message: `Product has been created successfully`,
      payload: result,
    });
  } catch (error) {
    next(error)
  }
};

// PATCH: "/api/product/:id" | Update product by admin
export const updateProductById: ExpressProps = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) return errorResponse(res, {
      statusCode: 409,
      message: 'The product does not exist',
    });

    const body = req.body;
    const slug = slugify(body?.name, { lower: true });
    const result = await Product.findByIdAndUpdate(
      id,
      { ...body, slug: slug, },
      { runValidators: true }
    );

    return successResponse(res, {
      statusCode: 200,
      message: `Product has been updated successfully`,
      payload: result,
    });

  } catch (error: any) {
    if (error["codeName"] === "DuplicateKey") {
      return errorResponse(res, {
        statusCode: 406,
        message: `Product ${Object.keys(error["keyValue"]!)[0]} must be unique`
      });
    };

    if (error?.message?.includes("ObjectId")) {
      return errorResponse(res, {
        statusCode: 406,
        message: "Invalid product id"
      });
    };

    next(error)
  }
};

// GET: "/api/product" | Get all products
export const getAllProducts: ExpressProps = async (req, res, next) => {
  try {
    const search = req.query.search || '';
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;

    const searchRegExp = new RegExp('.*' + search + '.*', 'i');

    const filter = {
      $or: [
        { name: { $regex: searchRegExp } },
        { slug: { $regex: searchRegExp } },
        { brand: { $regex: searchRegExp } },
        { tags: { $elemMatch: { $regex: searchRegExp } } },
      ]
    }

    const products = await Product.find(filter)
      .populate('category')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    // if (!products.length)
    //   return errorResponse(res, { statusCode: 404, message: 'Products not found' });

    const count = await Product.find(filter).countDocuments();

    const result = {
      products,
      pagination: createPagination({ count, limit, page }),
    }

    return successResponse(res, {
      statusCode: 200,
      message: `Products were returned successfully`,
      payload: result,
    });
  } catch (error) {
    next(error)
  }
};

// GET: "/api/product:slug" | Get product by slug
export const getProductBySlug: ExpressProps = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const product = await Product.findOne({ slug }).populate('category');

    if (!product)
      return errorResponse(res, { statusCode: 404, message: 'The product does not exist' });

    return successResponse(res, {
      statusCode: 200,
      message: 'Product was returned successfully',
      payload: { product }
    });
  } catch (error) {
    next(error);
  }
};

// DELETE: "/api/product/:id" | Delete product by ID
export const deleteProductById: ExpressProps = async (req, res, next) => {
  try {
    const { id } = req.params;

    await Product.findByIdAndDelete(id);

    return successResponse(res, {
      statusCode: 200,
      message: 'Product has been deleted successfully',
      payload: {}
    });
  } catch (error) {
    next(error);
  }
};