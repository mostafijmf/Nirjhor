"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../middlewares/auth");
const userController_1 = require("../controllers/userController");
const userRouter = express_1.default.Router();
userRouter.get('/', auth_1.isLoggedIn, auth_1.isAdmin, userController_1.adminGetUsers);
userRouter.get('/get-profile', auth_1.isLoggedIn, userController_1.getUserProfileByToken);
userRouter.get('/:id', auth_1.isLoggedIn, userController_1.getUserById);
exports.default = userRouter;
