"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../middlewares/auth");
const mediaController_1 = require("../controllers/mediaController");
const multer_1 = require("../middlewares/multer");
const mediaRouter = express_1.default.Router();
mediaRouter.post('/upload', auth_1.isLoggedIn, auth_1.isAdmin, multer_1.mediaProcessByMulter.array("media", 10), mediaController_1.uploadMedia);
mediaRouter.get('/', auth_1.isLoggedIn, auth_1.isAdmin, mediaController_1.getAllMedia);
mediaRouter.delete('/multiple', auth_1.isLoggedIn, auth_1.isAdmin, mediaController_1.deleteMultipleMediaByIds);
mediaRouter.delete('/:id', auth_1.isLoggedIn, auth_1.isAdmin, mediaController_1.deleteMediaById);
exports.default = mediaRouter;
