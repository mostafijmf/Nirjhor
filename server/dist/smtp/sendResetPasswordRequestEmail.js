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
const secret_1 = require("../libs/secret");
const transporter_1 = __importDefault(require("./transporter"));
const sendResetPasswordRequestEmail = (_a) => __awaiter(void 0, [_a], void 0, function* ({ userName, email, token }) {
    const resetUrl = `${secret_1.BASE_URL}/auth/reset-password?token=${token}`;
    try {
        const mailOptions = {
            from: secret_1.SMTP_NOREPLY,
            to: email,
            subject: "Forgot Your Password?",
            html: `
                <!DOCTYPE html
                PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
                <html xmlns="http://www.w3.org/1999/xhtml">

                <head>
                <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>Reset Your Password</title>
                </head>

                <body
                style="margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; font-size: 16px; line-height: 1.5; color: #333333; background-color: #f7f7f7;">
                <!-- Main Table -->
                <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f7f7f7;">
                    <tr>
                    <td align="center" style="padding: 20px 0;">
                        <!-- Email Container -->
                        <table border="0" cellpadding="0" cellspacing="0" width="600"
                        style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);">
                        <!-- Header -->
                        <tr>
                            <td align="center" style="padding: 30px 30px 20px 30px; border-bottom: 1px solid #eeeeee;">
                            <img src="${secret_1.API_URL}/static/logo.png" alt="Nirjhor Logo" width="150" height="50"
                                style="display: block;" />
                            </td>
                        </tr>

                        <!-- Content -->
                        <tr>
                            <td style="padding: 30px;">
                            <table border="0" cellpadding="0" cellspacing="0" width="100%">
                                <tr>
                                <td style="padding-bottom: 20px; font-size: 24px; font-weight: bold; color: #333333;">
                                    Password Reset Request
                                </td>
                                </tr>
                                <tr>
                                <td style="padding-bottom: 20px;">
                                    Hello ${userName},
                                </td>
                                </tr>
                                <tr>
                                <td style="padding-bottom: 20px;">
                                    We received a request to reset your password. If you didn't make this request, you can safely ignore
                                    this email.
                                </td>
                                </tr>
                                <tr>
                                <td style="padding-bottom: 20px;">
                                    To reset your password, click the button below. This link will expire in 10 minutes.
                                </td>
                                </tr>
                                <tr>
                                <td align="center" style="padding: 20px 0 30px 0;">
                                    <table border="0" cellpadding="0" cellspacing="0">
                                    <tr>
                                        <td align="center" bgcolor="#000000" style="border-radius: 4px;">
                                        <a href="${resetUrl}" target="_blank"
                                            style="display: inline-block; padding: 12px 24px; font-family: Arial, sans-serif; font-size: 16px; color: #ffffff; text-decoration: none; border-radius: 4px; font-weight: bold;">Reset
                                            Password</a>
                                        </td>
                                    </tr>
                                    </table>
                                </td>
                                </tr>
                                <tr>
                                <td style="padding-bottom: 10px;">
                                    If the button doesn't work, copy and paste this link into your browser:
                                </td>
                                </tr>
                                <tr>
                                <td style="padding-bottom: 20px; word-break: break-all;">
                                    <a href="${resetUrl}"
                                    style="color: #4285F4; text-decoration: underline; font-size: 14px;">${resetUrl}</a>
                                </td>
                                </tr>
                                <tr>
                                <td style="padding-top: 20px; border-top: 1px solid #eeeeee; font-size: 14px; color: #777777;">
                                    For security reasons, this password reset link will expire in 10 minutes. If you need assistance,
                                    please contact our support team.
                                </td>
                                </tr>
                            </table>
                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td
                            style="padding: 20px 30px; background-color: #f8f9fa; border-top: 1px solid #eeeeee; font-size: 14px; color: #777777; text-align: center; border-bottom-left-radius: 8px; border-bottom-right-radius: 8px;">
                            <p style="margin: 0 0 10px 0;">© ${new Date().getFullYear()} Nirjhor. All rights reserved.</p>
                            <!-- <p style="margin: 0 0 10px 0;">123 Main Street, City, Country</p> -->
                            <!-- <p style="margin: 0;">
                                <a href="${secret_1.BASE_URL}/terms-and-conditions"
                                style="color: #4285F4; text-decoration: underline; margin: 0 10px;">Terms</a>
                                <a href="${secret_1.BASE_URL}/privacy-policy"
                                style="color: #4285F4; text-decoration: underline; margin: 0 10px;">Privacy</a>
                                <a href="${secret_1.BASE_URL}/contact"
                                style="color: #4285F4; text-decoration: underline; margin: 0 10px;">Contact</a>
                            </p> -->
                            </td>
                        </tr>
                        </table>

                        <!-- Unsubscribe -->
                        <table border="0" cellpadding="0" cellspacing="0" width="600">
                        <tr>
                            <td align="center" style="padding: 20px 0; font-size: 12px; color: #999999;">
                            <p style="margin: 0;">This is an automated email, please do not reply.</p>
                            <p style="margin: 10px 0 0 0;">If you did not request this password reset, please ignore this email.</p>
                            </td>
                        </tr>
                        </table>
                    </td>
                    </tr>
                </table>
                </body>

                </html>
          `,
        };
        const info = yield transporter_1.default.sendMail(mailOptions);
        console.log("Email sent: %s", info.response);
        return info;
    }
    catch (error) {
        console.error("Failed to send email: ", error);
        throw error;
    }
});
exports.default = sendResetPasswordRequestEmail;
