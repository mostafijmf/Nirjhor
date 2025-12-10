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
exports.getAllCategories = exports.deleteCategoryById = exports.updateCategoryById = exports.createCategory = void 0;
const categoryModel_1 = __importDefault(require("../models/categoryModel"));
const responseController_1 = require("./responseController");
const slugify_1 = __importDefault(require("slugify"));
// POST: "/api/category" | Create category by admin
const createCategory = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = req.body;
        // console.log(body);
        const slug = (0, slugify_1.default)(body === null || body === void 0 ? void 0 : body.name, { lower: true });
        const isExist = yield categoryModel_1.default.findOne({ slug });
        if (isExist)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 409,
                message: 'Category name and slug must be unique',
            });
        const result = yield categoryModel_1.default.create(Object.assign(Object.assign({}, body), { slug: slug }));
        return (0, responseController_1.successResponse)(res, {
            statusCode: 201,
            message: `Category has been created successfully`,
            payload: result,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.createCategory = createCategory;
// PATCH: "/api/category/:id" | update category by admin
const updateCategoryById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const body = req.body;
        const category = yield categoryModel_1.default.findById(id);
        if (!category)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 404,
                message: 'Category is not found',
            });
        const slug = (0, slugify_1.default)(body === null || body === void 0 ? void 0 : body.name, { lower: true });
        const result = yield categoryModel_1.default.findByIdAndUpdate(id, Object.assign(Object.assign({}, body), { slug: slug }));
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `Category has been updated successfully`,
            payload: result,
        });
    }
    catch (error) {
        if ((error === null || error === void 0 ? void 0 : error.code) === 11000) {
            // const field = Object.keys(error.keyValue)[0];
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 409,
                message: `Name or slug already exists.`,
            });
        }
        next(error);
    }
});
exports.updateCategoryById = updateCategoryById;
// DELETE: "/api/category/:id" | delete category by admin
const deleteCategoryById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const category = yield categoryModel_1.default.findById(id);
        if (!category)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 404,
                message: 'Oops... the category not found',
            });
        yield categoryModel_1.default.findByIdAndDelete(id);
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `Category has been deleted successfully`,
            payload: {},
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteCategoryById = deleteCategoryById;
// GET: "/api/category" | Get all categories
const getAllCategories = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield categoryModel_1.default.find();
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `Categories were returned successfully`,
            payload: result,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.getAllCategories = getAllCategories;
