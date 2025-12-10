import { BASE_URL, SITE_NAME, SMTP_NOREPLY } from "../libs/secret";
import transporter from "./transporter";

// <!-- Send verification a link via email when user registering -->
const sendEmailVerificationLink = async ({ email, token }: { email: string; token: string }) => {
    try {
        const mailOptions = {
            from: SMTP_NOREPLY,
            to: email,
            subject: `Verify email: Confirm your ${SITE_NAME} account`,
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
                        <a href="${BASE_URL}" target="_blank"
                            style="display: block; text-decoration: none; margin-bottom: 10px; text-align: center;"
                        >
                            <h1 style='font-size: 30px; color: #181818;margin: 0;'>${SITE_NAME}</h1>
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
                            <a href="${BASE_URL + "/verify-account?token=" + token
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
                    <p style="text-align: center; color: #151C48;">&copy; ${SITE_NAME} Clothing ${new Date().getFullYear()}</p>
                </div>
            `,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log("Email sent: %s", info.response);
        return info;
    } catch (error) {
        console.error("Failed to send email: ", error);
        throw error;
    }
};

export default sendEmailVerificationLink;
