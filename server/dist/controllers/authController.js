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
exports.updatePasswordById = exports.resetPassword = exports.resetPasswordRequest = exports.handleRefreshToken = exports.handleLogout = exports.handleLogin = exports.verifyUserAccount = exports.handleRegister = void 0;
const bcryptjs_1 = require("bcryptjs");
const createJWT_1 = require("../libs/createJWT");
const userModel_1 = __importDefault(require("../models/userModel"));
const sendEmailVerificationLink_1 = __importDefault(require("../smtp/sendEmailVerificationLink"));
const responseController_1 = require("./responseController");
const sendResetPasswordRequestEmail_1 = __importDefault(require("../smtp/sendResetPasswordRequestEmail"));
const handleRegister = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const body = req.body;
        const isEmailExist = yield userModel_1.default.findOne({ email: body.email });
        if (isEmailExist)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 409,
                message: 'This email already taken!',
                inputError: {
                    email: `This email already taken!`
                }
            });
        const token = yield (0, createJWT_1.createJWT)({ type: "access", payload: body, expiresIn: "5m" });
        yield (0, sendEmailVerificationLink_1.default)({ email: body.email, token: token });
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `Check your mailbox. We've sent a verification link to ${body.email}`,
            payload: {},
        });
    }
    catch (error) {
        next(error);
    }
});
exports.handleRegister = handleRegister;
const verifyUserAccount = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const token = req.body.token;
        if (!token)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 404,
                message: 'Token not found',
            });
        const decoded = yield (0, createJWT_1.verifyJWT)(token, "access");
        if (!decoded)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 403,
                message: 'Sorry, failed to verify your account',
            });
        const isEmailExist = yield userModel_1.default.exists({ email: decoded.email });
        if (isEmailExist) {
            if (isEmailExist === null || isEmailExist === void 0 ? void 0 : isEmailExist.emailVerified) {
                return (0, responseController_1.errorResponse)(res, {
                    statusCode: 409,
                    message: "This link already used"
                });
            }
            ;
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 409,
                message: 'User already exist with this email'
            });
        }
        const data = {
            name: decoded.name,
            phone: decoded.phone,
            email: decoded.email,
            password: decoded.password,
            emailVerified: true,
            status: "active",
            role: "user",
        };
        yield userModel_1.default.create(data);
        return (0, responseController_1.successResponse)(res, {
            statusCode: 201,
            message: "Your email has been verified successfully. Now you can login.",
        });
    }
    catch (error) {
        next(error);
    }
});
exports.verifyUserAccount = verifyUserAccount;
const handleLogin = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { phone_email, password, keep_login } = req.body;
        const user = yield userModel_1.default.findOne({
            $or: [{ email: phone_email }, { phone: phone_email }],
        });
        // const user = await User.findOne({ email });
        if (!user)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 404,
                message: 'User does not exist.',
                inputError: {
                    phone_email: `Incorrect phone number or email address`
                }
            });
        const passMatch = yield (0, bcryptjs_1.compare)(password, user.password);
        if (!passMatch)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 401,
                message: 'Incorrect password',
                inputError: {
                    password: `Incorrect password`
                }
            });
        if (user.status === "block")
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 403,
                message: 'Your account is blocked. Please contact with our customer support',
            });
        const expiredIn = keep_login ? 60 * 60 * 24 * 30 : 60 * 60 * 24 * 7; // 30-days : 7-days
        const accessToken = yield (0, createJWT_1.createJWT)({
            type: "access",
            expiresIn: `1h`,
            payload: {
                _id: user._id,
                role: user.role,
                name: user.name,
            }
        });
        const refreshToken = yield (0, createJWT_1.createJWT)({
            type: "refresh",
            expiresIn: `${expiredIn}sec`,
            payload: {
                _id: user._id,
                role: user.role,
                name: user.name,
            }
        });
        res.cookie('accessToken', accessToken, {
            maxAge: 3600 * 1000, // 1h
            httpOnly: true,
            // secure: true,
            sameSite: 'none',
        });
        res.cookie('refreshToken', refreshToken, {
            maxAge: expiredIn * 1000, // convert to millisecond
            httpOnly: true,
            // secure: true,
            sameSite: 'none',
        });
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `User logged-in successfully`,
            payload: {},
        });
    }
    catch (error) {
        next(error);
    }
});
exports.handleLogin = handleLogin;
const handleLogout = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        res.clearCookie('accessToken');
        res.clearCookie('refreshToken');
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `User logged-out successfully`,
            payload: {},
        });
    }
    catch (error) {
        next(error);
    }
});
exports.handleLogout = handleLogout;
const handleRefreshToken = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const oldRefreshToken = req.cookies.refreshToken;
        const decoded = yield (0, createJWT_1.verifyJWT)(oldRefreshToken, "refresh");
        if (!decoded)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 401,
                message: 'Session timeout. Please login again',
            });
        const accessToken = yield (0, createJWT_1.createJWT)({
            type: "access",
            expiresIn: `1h`,
            payload: {
                _id: decoded === null || decoded === void 0 ? void 0 : decoded._id,
                role: decoded === null || decoded === void 0 ? void 0 : decoded.role,
                name: decoded === null || decoded === void 0 ? void 0 : decoded.name,
            }
        });
        res.cookie('accessToken', accessToken, {
            maxAge: 60 * 60 * 1000,
            httpOnly: true,
            // secure: true,
            sameSite: 'none',
        });
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: "New access token is generated",
            payload: {},
        });
    }
    catch (error) {
        next(error);
    }
});
exports.handleRefreshToken = handleRefreshToken;
const resetPasswordRequest = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email } = req.body;
        const user = yield userModel_1.default.findOne({ email });
        if (!user)
            return (0, responseController_1.errorResponse)(res, { statusCode: 404, message: 'User does not exist' });
        const token = yield (0, createJWT_1.createJWT)({ type: "access", payload: { email }, expiresIn: "10m" });
        yield (0, sendResetPasswordRequestEmail_1.default)({ userName: user.name, email, token });
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `Check your mailbox. We've sent a password reset link to ${email}`,
            payload: {},
        });
    }
    catch (error) {
        next(error);
    }
});
exports.resetPasswordRequest = resetPasswordRequest;
const resetPassword = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { token, newPassword } = req.body;
        const decoded = yield (0, createJWT_1.verifyJWT)(token, "access");
        if (!decoded)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 403,
                message: 'Sorry, the link has expired',
            });
        const user = yield userModel_1.default.findOneAndUpdate({ email: decoded.email }, { password: newPassword }, { new: true }).select('-password');
        if (!user)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 400,
                message: 'Failed to reset password',
            });
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `Password reset successful`,
            payload: {},
        });
    }
    catch (error) {
        next(error);
    }
});
exports.resetPassword = resetPassword;
const updatePasswordById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { oldPassword, newPassword } = req.body;
        const id = req.params.id;
        const user = yield userModel_1.default.findById(id);
        if (!user)
            return (0, responseController_1.errorResponse)(res, { statusCode: 404, message: 'User does not exist' });
        const passMatch = yield (0, bcryptjs_1.compare)(oldPassword, user.password);
        if (!passMatch)
            return (0, responseController_1.errorResponse)(res, {
                statusCode: 401,
                message: 'Incorrect old password',
                inputError: {
                    oldPassword: `Incorrect old password`
                }
            });
        const updateUser = yield userModel_1.default.findByIdAndUpdate(id, { $set: { password: newPassword } }, { new: true }).select('-password');
        if (!updateUser) {
            return (0, responseController_1.errorResponse)(res, { statusCode: 400, message: 'Failed to update new password' });
        }
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `Password is updated successfully`,
            payload: { user: updateUser },
        });
    }
    catch (error) {
        next(error);
    }
});
exports.updatePasswordById = updatePasswordById;
