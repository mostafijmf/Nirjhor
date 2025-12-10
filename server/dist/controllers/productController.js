"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProductById = exports.getProductBySlug = exports.getAllProducts = exports.updateProductById = exports.createProduct = void 0;
const pagination_1 = __importDefault(require("../libs/pagination"));
const productModel_1 = __importDefault(require("../models/productModel"));
const responseController_1 = require("./responseController");
const slugify_1 = __importDefault(require("slugify"));
// POST: "/api/product" | Create product by admin
const createProduct = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = req.body;
        const slug = (0, slugify_1.default)(body === null || body === void 0 ? void 0 : body.name, { lower: true });
        const isExist = yield productModel_1.default.findOne({ slug });
        if (isExist)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 409,
                message: 'Product name must be unique',
            });
        const result = yield productModel_1.default.create(Object.assign(Object.assign({}, body), { slug: slug }));
        return (0, responseController_1.successResponse)(res, {
            statusCode: 201,
            message: `Product has been created successfully`,
            payload: result,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createProduct = createProduct;
// PATCH: "/api/product/:id" | Update product by admin
const updateProductById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const { id } = req.params;
        const product = yield productModel_1.default.findById(id);
        if (!product)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 409,
                message: 'The product does not exist',
            });
        const body = req.body;
        const slug = (0, slugify_1.default)(body === null || body === void 0 ? void 0 : body.name, { lower: true });
        const result = yield productModel_1.default.findByIdAndUpdate(id, Object.assign(Object.assign({}, body), { slug: slug }), { runValidators: true });
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `Product has been updated successfully`,
            payload: result,
        });
    }
    catch (error) {
        if (error["codeName"] === "DuplicateKey") {
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 406,
                message: `Product ${Object.keys(error["keyValue"])[0]} must be unique`
            });
        }
        ;
        if ((_a = error === null || error === void 0 ? void 0 : error.message) === null || _a === void 0 ? void 0 : _a.includes("ObjectId")) {
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 406,
                message: "Invalid product id"
            });
        }
        ;
        next(error);
    }
});
exports.updateProductById = updateProductById;
// GET: "/api/product" | Get all products
const getAllProducts = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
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
        };
        const products = yield productModel_1.default.find(filter)
            .populate('category')
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 });
        // if (!products.length)
        //   return errorResponse(res, { statusCode: 404, message: 'Products not found' });
        const count = yield productModel_1.default.find(filter).countDocuments();
        const result = {
            products,
            pagination: (0, pagination_1.default)({ count, limit, page }),
        };
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `Products were returned successfully`,
            payload: result,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.getAllProducts = getAllProducts;
// GET: "/api/product:slug" | Get product by slug
const getProductBySlug = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { slug } = req.params;
        const product = yield productModel_1.default.findOne({ slug }).populate('category');
        if (!product)
            return (0, responseController_1.errorResponse)(res, { statusCode: 404, message: 'The product does not exist' });
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: 'Product was returned successfully',
            payload: { product }
        });
    }
    catch (error) {
        next(error);
    }
});
exports.getProductBySlug = getProductBySlug;
// DELETE: "/api/product/:id" | Delete product by ID
const deleteProductById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        yield productModel_1.default.findByIdAndDelete(id);
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: 'Product has been deleted successfully',
            payload: {}
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteProductById = deleteProductById;
