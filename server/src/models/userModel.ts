import validator from "validator";
import { Model, Schema, model, models } from "mongoose";
import bcrypt from "bcryptjs";
import { isValidPhoneNumber } from "libphonenumber-js";
import { IUser } from "../types";

const userSchema = new Schema<IUser>(
    {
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
                validator: function (value: string) {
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
                validator: (value: string) =>
                    validator.isStrongPassword(value, {
                        minLength: 6,
                        // minNumbers: 1,
                        // minUppercase: 1,
                        // minSymbols: 1,
                    }),
                message: "Password {VALUE} is not enough strong!",
            },
            set: (v: string) => bcrypt.hashSync(v, bcrypt.genSaltSync(12)),
        },
        phone: {
            type: String,
            // required: function () {
            //     if (this.isGoogle || this.isFacebook) return false;
            //     return true;
            // },
            // validate: {
            //     validator: function (v: string) {
            //         return isValidPhoneNumber(v, "QA");
            //     },
            //     message: "Invalid phone number",
            // },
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
                validator: async function (value: string) {
                    const count = await (this.constructor as Model<IUser>).countDocuments({ role: "admin" });
                    if (value === "admin" && count > 0) {
                        return false;
                    }
                    return true;
                },
                message: "Only one admin account is allowed",
            },
        },
        wishlist: [
            {
                productId: { type: Schema.Types.ObjectId, ref: "Product" },
                addedAt: { type: Date, default: Date.now },
            },
        ],
        cart: [
            {
                productId: { type: Schema.Types.ObjectId, ref: "Product" },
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
    },
    { timestamps: true }
);

const User = models.User || model("User", userSchema);

export default User;
