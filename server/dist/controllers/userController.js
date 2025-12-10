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
exports.getUserProfileByToken = exports.getUserById = exports.adminGetUsers = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const userModel_1 = __importDefault(require("../models/userModel"));
const responseController_1 = require("./responseController");
// <!-- Admin Get all Users -->
const adminGetUsers = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const search = req.query.search || '';
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const order_by = ((_a = req.query.order_by) === null || _a === void 0 ? void 0 : _a.toString().toLowerCase()) || '';
        const searchRegExp = new RegExp('.*' + search + '.*', 'i');
        const filter = {
            isAdmin: { $ne: true },
            $or: [
                { name: { $regex: searchRegExp } },
                { email: { $regex: searchRegExp } },
                { phone: { $regex: searchRegExp } },
            ]
        };
        if (order_by && order_by !== "all")
            filter.role = order_by;
        const options = { password: 0 };
        const users = yield userModel_1.default.find(filter, options)
            .sort({ createdAt: -1 })
            .limit(limit)
            .skip((page - 1) * limit);
        const count = yield userModel_1.default.find(filter).countDocuments();
        // if (!users.length) return errorResponse(res, { statusCode: 404, message: 'Users not found' });
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: 'Users were returned',
            payload: {
                users,
                pagination: {
                    totalPage: Math.ceil(count / limit),
                    currentPage: page,
                    previousPage: page > 1 ? page - 1 : null,
                    nextPage: page < Math.ceil(count / limit) ? page + 1 : null,
                },
            },
        });
    }
    catch (error) {
        next(error);
    }
});
exports.adminGetUsers = adminGetUsers;
// <!-- Get User By Id -->
const getUserById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = req.params.id;
        const user = yield userModel_1.default.findById(id, { password: 0 });
        if (!user)
            return (0, responseController_1.errorResponse)(res, { statusCode: 404, message: 'User does not exist' });
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: 'User was returned successfully',
            payload: { user },
        });
    }
    catch (error) {
        if (error instanceof mongoose_1.default.Error) {
            return (0, responseController_1.errorResponse)(res, { statusCode: 400, message: 'Invalid user id' });
        }
        ;
        next(error);
    }
});
exports.getUserById = getUserById;
// <!-- Get User By Id -->
const getUserProfileByToken = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const id = (_a = (yield (req === null || req === void 0 ? void 0 : req.user))) === null || _a === void 0 ? void 0 : _a._id;
        const user = yield userModel_1.default.findById(id, { password: 0 });
        if (!user)
            return (0, responseController_1.errorResponse)(res, { statusCode: 404, message: 'User does not exist' });
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: 'User was returned successfully',
            payload: { user },
        });
    }
    catch (error) {
        if (error instanceof mongoose_1.default.Error) {
            return (0, responseController_1.errorResponse)(res, { statusCode: 400, message: 'Invalid user id' });
        }
        ;
        next(error);
    }
});
exports.getUserProfileByToken = getUserProfileByToken;
