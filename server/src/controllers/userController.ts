import mongoose from "mongoose";
import User from "../models/userModel";
import { ExpressProps } from "../types";
import { errorResponse, successResponse } from "./responseController";
import { compare } from "bcryptjs";

// <!-- Admin Get all Users -->
export const adminGetUsers: ExpressProps = async (req, res, next) => {
  try {
    const search = req.query.search || '';
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const order_by = req.query.order_by?.toString().toLowerCase() || '';

    const searchRegExp = new RegExp('.*' + search + '.*', 'i');
    const filter: any = {
      isAdmin: { $ne: true },
      $or: [
        { name: { $regex: searchRegExp } },
        { email: { $regex: searchRegExp } },
        { phone: { $regex: searchRegExp } },
      ]
    };
    if (order_by && order_by !== "all") filter.role = order_by;

    const options = { password: 0 };

    const users = await User.find(filter, options)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const count = await User.find(filter).countDocuments();

    // if (!users.length) return errorResponse(res, { statusCode: 404, message: 'Users not found' });
    return successResponse(res, {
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
  } catch (error) {
    next(error);
  }
};

// <!-- Get User By Id -->
export const getUserById: ExpressProps = async (req, res, next) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id, { password: 0 });
    if (!user) return errorResponse(res, { statusCode: 404, message: 'User does not exist' });

    return successResponse(res, {
      statusCode: 200,
      message: 'User was returned successfully',
      payload: { user },
    });

  } catch (error) {
    if (error instanceof mongoose.Error) {
      return errorResponse(res, { statusCode: 400, message: 'Invalid user id' });
    };
    next(error);
  }
};

// <!-- Get User By Id -->
export const getUserProfileByToken: ExpressProps = async (req, res, next) => {
  try {
    const id = (await req?.user)?._id;
    const user = await User.findById(id, { password: 0 });
    if (!user) return errorResponse(res, { statusCode: 404, message: 'User does not exist' });

    return successResponse(res, {
      statusCode: 200,
      message: 'User was returned successfully',
      payload: { user },
    });

  } catch (error) {
    if (error instanceof mongoose.Error) {
      return errorResponse(res, { statusCode: 400, message: 'Invalid user id' });
    };
    next(error);
  }
};

// <!-- Update User By Id -->
export const updateUserById: ExpressProps = async (req, res, next) => {
  try {
    const id = req.params.id;

    if (req?.user?._id !== id)
      return errorResponse(res, { statusCode: 403, message: "Unauthorized user can't proceed" });

    const user = await User.findById(id, { password: 0 });
    if (!user)
      return errorResponse(res, { statusCode: 404, message: 'User does not exist' });

    const body = req.body;

    const updatedUser = await User.findByIdAndUpdate(id, body);

    return successResponse(res, {
      statusCode: 200,
      message: 'User was updated successfully',
      payload: { user: updatedUser },
    });

  } catch (error) {
    if (error instanceof mongoose.Error) {
      return errorResponse(res, { statusCode: 400, message: 'Invalid user id' });
    };
    next(error);
  }
};

// <!-- Update User Password By Id -->
export const updateUserPasswordById: ExpressProps = async (req, res, next) => {
  try {
    const id = req.params.id;

    if (req?.user?._id !== id)
      return errorResponse(res, { statusCode: 403, message: "Unauthorized user can't proceed" });

    const user = await User.findById(id);
    if (!user)
      return errorResponse(res, { statusCode: 404, message: 'User does not exist' });

    const body = req.body;

    const passMatch = await compare(body?.oldPassword, user.password);
    if (!passMatch) return errorResponse(res, {
      statusCode: 401,
      message: 'Incorrect old password',
      inputError: {
        password: `Incorrect old password`
      }
    });

    await User.findByIdAndUpdate(id, { password: body?.password }, { password: 0 });

    return successResponse(res, {
      statusCode: 200,
      message: 'Password updated successfully',
      payload: {},
    });

  } catch (error) {
    if (error instanceof mongoose.Error) {
      return errorResponse(res, { statusCode: 400, message: 'Invalid user id' });
    };
    next(error);
  }
};
