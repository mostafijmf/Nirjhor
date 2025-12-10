import { compare } from "bcryptjs";
import { createJWT, verifyJWT } from "../libs/createJWT";
import User from "../models/userModel";
import sendEmailVerificationLink from "../smtp/sendEmailVerificationLink";
import { ExpressProps } from "../types";
import { errorResponse, successResponse } from "./responseController";
import sendResetPasswordRequestEmail from "../smtp/sendResetPasswordRequestEmail";

export const handleRegister: ExpressProps = async (req, res, next) => {
  try {
    const body = req.body;
    const isEmailExist = await User.findOne({ email: body.email });
    if (isEmailExist) return errorResponse(res, {
      statusCode: 409,
      message: 'This email already taken!',
      inputError: {
        email: `This email already taken!`
      }
    });

    const token = await createJWT({ type: "access", payload: body, expiresIn: "5m" });
    await sendEmailVerificationLink({ email: body.email, token: token });

    return successResponse(res, {
      statusCode: 200,
      message: `Check your mailbox. We've sent a verification link to ${body.email}`,
      payload: {},
    });
  } catch (error) {
    next(error)
  }
};

export const verifyUserAccount: ExpressProps = async (req, res, next) => {
  try {
    const token = req.body.token;
    if (!token) return errorResponse(res, {
      statusCode: 404,
      message: 'Token not found',
    });

    const decoded = await verifyJWT(token, "access");
    if (!decoded) return errorResponse(res, {
      statusCode: 403,
      message: 'Sorry, failed to verify your account',
    });

    const isEmailExist: any = await User.exists({ email: decoded.email });
    if (isEmailExist) {
      if (isEmailExist?.emailVerified) {
        return errorResponse(res, {
          statusCode: 409,
          message: "This link already used"
        })
      };
      return errorResponse(res, {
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
    }

    await User.create(data);
    return successResponse(res, {
      statusCode: 201,
      message: "Your email has been verified successfully. Now you can login.",
    });
  } catch (error) {
    next(error);
  }
}

export const handleLogin: ExpressProps = async (req, res, next) => {
  try {
    const { email, password, isRemember: keep_login } = req.body;
    // console.log(req.body);
    // const user = await User.findOne({
    //   $or: [{ email: phone_email }, { phone: phone_email }],
    // });
    const user = await User.findOne({ email });

    if (!user) return errorResponse(res, {
      statusCode: 404,
      message: 'Incorrect email address.',
      inputError: {
        email: `Incorrect email address.`
      }
    });

    const passMatch = await compare(password, user.password);
    if (!passMatch) return errorResponse(res, {
      statusCode: 401,
      message: 'Incorrect password',
      inputError: {
        password: `Incorrect password`
      }
    });

    if (user.status === "block")
      return errorResponse(res, {
        statusCode: 403,
        message: 'Your account is blocked. Please contact with our customer support',
      });

    const expiredIn = keep_login ? 60 * 60 * 24 * 30 : 60 * 60 * 24 * 7; // 30-days : 7-days
    const accessToken = await createJWT({
      type: "access",
      expiresIn: `1h`,
      payload: {
        _id: user._id,
        role: user.role,
        name: user.name,
      }
    });

    const refreshToken = await createJWT({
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
      secure: true,
      sameSite: 'none',
    });

    res.cookie('refreshToken', refreshToken, {
      maxAge: expiredIn * 1000, // convert to millisecond
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });

    return successResponse(res, {
      statusCode: 200,
      message: `User logged-in successfully`,
      payload: {},
    });
  } catch (error) {
    next(error);
  }
};

export const handleLogout: ExpressProps = async (req, res, next) => {
  try {
    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    return successResponse(res, {
      statusCode: 200,
      message: `User logged-out successfully`,
      payload: {},
    });
  } catch (error) {
    next(error);
  }
};

export const validateAuthToken: ExpressProps = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ,");
    const accessToken = token![0].split("=")[1];
    const refreshToken = token![1].split("=")[1];
    // console.log({ accessToken, refreshToken });

    // const oldRefreshToken = req.headers.authorization?.split(" ")[1];

    const decoded: any = await verifyJWT(refreshToken, "refresh");
    if (!decoded) return errorResponse(res, {
      statusCode: 401,
      message: 'Session timeout. Please login again',
    });

    const newAccessToken = await createJWT({
      type: "access",
      expiresIn: `1h`,
      payload: {
        _id: decoded?._id,
        role: decoded?.role,
        name: decoded?.name,
      }
    });

    res.cookie('accessToken', newAccessToken, {
      maxAge: 60 * 60 * 1000,
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });

    return successResponse(res, {
      statusCode: 200,
      message: "New access token is generated",
      payload: {},
    });
  } catch (error) {
    next(error);
  }
};

export const resetPasswordRequest: ExpressProps = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return errorResponse(res, { statusCode: 404, message: 'User does not exist' });


    const token = await createJWT({ type: "access", payload: { email }, expiresIn: "10m" });
    await sendResetPasswordRequestEmail({ userName: user.name, email, token });

    return successResponse(res, {
      statusCode: 200,
      message: `Check your mailbox. We've sent a password reset link to ${email}`,
      payload: {},
    });

  } catch (error) {
    next(error);
  }
}

export const resetPassword: ExpressProps = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;

    const decoded = await verifyJWT(token, "access");
    if (!decoded) return errorResponse(res, {
      statusCode: 403,
      message: 'Sorry, the link has expired',
    });

    const user = await User.findOneAndUpdate(
      { email: decoded.email },
      { password: newPassword },
      { new: true },
    ).select('-password');

    if (!user) return errorResponse(res, {
      statusCode: 400,
      message: 'Failed to reset password',
    });

    return successResponse(res, {
      statusCode: 200,
      message: `Password reset successful`,
      payload: {},
    });

  } catch (error) {
    next(error);
  }
}

export const updatePasswordById: ExpressProps = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const id = req.params.id;

    const user = await User.findById(id);
    if (!user) return errorResponse(res, { statusCode: 404, message: 'User does not exist' });

    const passMatch = await compare(oldPassword, user.password);
    if (!passMatch) return errorResponse(res, {
      statusCode: 401,
      message: 'Incorrect old password',
      inputError: {
        oldPassword: `Incorrect old password`
      }
    });

    const updateUser = await User.findByIdAndUpdate(
      id,
      { $set: { password: newPassword } },
      { new: true }
    ).select('-password');

    if (!updateUser) {
      return errorResponse(res, { statusCode: 400, message: 'Failed to update new password' });
    }

    return successResponse(res, {
      statusCode: 200,
      message: `Password is updated successfully`,
      payload: { user: updateUser },
    });

  } catch (error) {
    next(error);
  }
}
