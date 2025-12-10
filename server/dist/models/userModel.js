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
const validator_1 = __importDefault(require("validator"));
const mongoose_1 = require("mongoose");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const libphonenumber_js_1 = require("libphonenumber-js");
const userSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, "User name is required"],
        trim: true,
        minlength: [3, "Minimum name should be 3 characters"],
        maxlength: [31, "Maximum name should be 31 characters"],
    },
    email: {
        type: String,
        trim: true,
        unique: true,
        lowercase: true,
        validate: {
            validator: function (value) {
                return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(value);
            },
            message: "Please enter a valid email",
        },
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be 6 length"],
        validate: {
            validator: (value) => validator_1.default.isStrongPassword(value, {
                minLength: 6,
                // minNumbers: 1,
                // minUppercase: 1,
                // minSymbols: 1,
            }),
            message: "Password {VALUE} is not enough strong!",
        },
        set: (v) => bcryptjs_1.default.hashSync(v, bcryptjs_1.default.genSaltSync(12)),
    },
    phone: {
        type: String,
        required: function () {
            if (this.isGoogle || this.isFacebook)
                return false;
            return true;
        },
        validate: {
            validator: function (v) {
                return (0, libphonenumber_js_1.isValidPhoneNumber)(v, "QA");
            },
            message: "Invalid phone number",
        },
    },
    phoneVerified: {
        type: Boolean,
        default: false,
    },
    emailVerified: {
        type: Boolean,
        default: false,
    },
    status: {
        type: String,
        enum: ["pending", "active", "block"],
        default: "pending",
    },
    role: {
        type: String,
        enum: ["user", "admin", "moderator"],
        default: "user", validate: {
            validator: function (value) {
                return __awaiter(this, void 0, void 0, function* () {
                    const count = yield this.constructor.countDocuments({ role: "admin" });
                    if (value === "admin" && count > 0) {
                        return false;
                    }
                    return true;
                });
            },
            message: "Only one admin account is allowed",
        },
    },
    wishlist: [
        {
            productId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Product" },
            addedAt: { type: Date, default: Date.now },
        },
    ],
    cart: [
        {
            productId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Product" },
            quantity: { type: Number, default: 1 },
            color: { type: Object },
            size: { type: String },
            addedAt: { type: Date, default: Date.now },
        },
    ],
    // social authentication
    isGoogle: {
        type: Boolean,
        default: false,
    },
    isFacebook: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });
const User = mongoose_1.models.User || (0, mongoose_1.model)("User", userSchema);
exports.default = User;
