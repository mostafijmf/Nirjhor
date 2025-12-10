import { errorResponse } from "../controllers/responseController";
import { verifyJWT } from "../libs/createJWT";
import { ExpressProps } from "../types";


export const isLoggedIn: ExpressProps = async (req, res, next) => {
    try {
        const token = req.cookies.accessToken || req.headers.authorization?.split("=")[1];
        // console.log("Headers token: ", req.headers.authorization);
        // console.log("Token=", token);

        if (!token || token === "undefined") return errorResponse(res, {
            statusCode: 401,
            message: 'Access token not found. Please login again',
        });

        const decoded = await verifyJWT(token, 'access');
        if (!decoded) return errorResponse(res, {
            statusCode: 401,
            message: 'Invalid access token. Please login again',
        });

        req.user = decoded;
        next();
    } catch (error) {
        return next(error);
    }
};

export const isLoggedOut: ExpressProps = async (req, res, next) => {
    try {
        const token = req.cookies.refreshToken;
        if (token) return errorResponse(res, {
            statusCode: 400,
            message: 'User already logged-in',
        });
        next();
    } catch (error) {
        return next(error);
    }
};

export const isAdmin: ExpressProps = async (req, res, next) => {
    try {
        const user = await req.user;
        if (user.role !== "admin") return errorResponse(res, {
            statusCode: 403,
            message: "You do not have permission to access this route.",
        });

        next();
    } catch (error) {
        return next(error);
    }
}