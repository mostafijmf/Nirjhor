"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const category_1 = require("../validators/category");
const validators_1 = require("../validators");
const auth_1 = require("../middlewares/auth");
const categoryController_1 = require("../controllers/categoryController");
const categoryRouter = express_1.default.Router();
categoryRouter.post('/', auth_1.isLoggedIn, auth_1.isAdmin, category_1.validateCategoryData, validators_1.runValidation, categoryController_1.createCategory);
categoryRouter.patch('/:id', auth_1.isLoggedIn, auth_1.isAdmin, category_1.validateCategoryData, validators_1.runValidation, categoryController_1.updateCategoryById);
categoryRouter.delete('/:id', auth_1.isLoggedIn, auth_1.isAdmin, categoryController_1.deleteCategoryById);
categoryRouter.get('/', categoryController_1.getAllCategories);
exports.default = categoryRouter;
