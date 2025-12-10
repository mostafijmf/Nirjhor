"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../middlewares/auth");
const product_1 = require("../validators/product");
const validators_1 = require("../validators");
const productController_1 = require("../controllers/productController");
const productRouter = express_1.default.Router();
productRouter.get('/', productController_1.getAllProducts);
productRouter.get('/:slug', productController_1.getProductBySlug);
productRouter.post('/', auth_1.isLoggedIn, auth_1.isAdmin, product_1.validateProductData, validators_1.runValidation, productController_1.createProduct);
productRouter.patch('/:id', auth_1.isLoggedIn, auth_1.isAdmin, productController_1.updateProductById);
productRouter.delete('/:id', auth_1.isLoggedIn, auth_1.isAdmin, productController_1.deleteProductById);
exports.default = productRouter;
