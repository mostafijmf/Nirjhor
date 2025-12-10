"use strict";
var __awaiter =
  (this && this.__awaiter) ||
  function (thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P
        ? value
        : new P(function (resolve) {
            resolve(value);
          });
    }
    return new (P || (P = Promise))(function (resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  };
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, "__esModule", { value: true });
const secret_1 = require("../libs/secret");
const transporter_1 = __importDefault(require("./transporter"));
// <!-- Send verification a link via email when user registering -->
const sendEmailVerificationLink = (_a) =>
  __awaiter(void 0, [_a], void 0, function* ({ email, token }) {
    try {
      const mailOptions = {
        from: secret_1.SMTP_NOREPLY,
        to: email,
        subject: "Verify email: Confirm your Nirjhor account",
        html: `
                <div style="width: 100%; height: 100%; background-color: #F1F5F9; padding: 100px 0; font-family: 'Lato',sans-serif;">
                    <style>
                        #box {
                            box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1);
                        }
                        @media (max-width: 600px) {
                            #box {
                                width: 85% !important;
                                margin: 0 auto !important;
                            }
                        }
                    </style>
                    
                    <div id="box" style='width: 500px; margin: 0 auto; border-radius: 8px; background-color: #ffffff; padding: 30px;'>
                        <a href="${secret_1.BASE_URL}" target="_blank"
                            style="display: block; text-decoration: none; margin-bottom: 10px; text-align: center;"
                        >
                            <h1 style='font-size: 30px; color: #181818;margin: 0;'>Nirjhor</h1>
                        </a>
                        <hr />
                        <br>
                        <h2 style="margin: 0; text-align: center; font-size: 22px; font-weight: 400; color: #151C48;">
                            Verify your email address
                        </h2>
                        <br>
                        <p style="margin: 0; text-align: center; font-size: 16px; font-weight: 500; color: #151C48;">
                            To help us confirm that it’s you, please click the following link:
                        </p>
                        <br>
                        <div style="text-align: center; margin: 1rem 0;">
                            <a href="${
                              secret_1.BASE_URL + "/verify-token?token=" + token
                            }" target="_blank" style="display: inline-block; text-decoration: none; font-size: 16px; margin: 0; padding: 0.75rem 2.5rem; background-color: #181818; color: #ffffff;">
                                Verify
                            </a>
                        </div>
                        <br>
                        <p style="margin: 0; text-align: center; font-size: 16px">
                            For security reasons, this link will expire in 5 minutes.
                        </p>
                        <br>
                    </div>
                    <p style="text-align: center; color: #151C48;">&copy; Nirjhor Clothing ${new Date().getFullYear()}</p>
                </div>
            `,
      };
      const info = yield transporter_1.default.sendMail(mailOptions);
      console.log("Email sent: %s", info.response);
      return info;
    } catch (error) {
      console.error("Failed to send email: ", error);
      throw error;
    }
  });
exports.default = sendEmailVerificationLink;
