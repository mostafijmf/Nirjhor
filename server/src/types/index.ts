import { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";

declare module 'express' {
  export interface Request {
    user?: any;
  }
}
export type ExpressProps = (req: Request, res: Response, next: NextFunction) => Promise<any>;

// <!-- USER -->
export interface IUser {
  _id?: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  phoneVerified: boolean;
  emailVerified: boolean;
  status: "pending" | "active" | "block";
  role: "user" | "admin" | "moderator";
  wishlist?: { _id: string; productId: string; addedAt: Date }[];
  cart?: {
    productId: string;
    quantity: number;
    color: object;
    size: string;
    addedAt: Date;
  }[];
  isGoogle: boolean;
  isFacebook: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ICategory extends Document {
  _id?: mongoose.Types.ObjectId | string;
  name: string;
  slug: string;
  thumbnail?: string;
  parentCategory?: mongoose.Types.ObjectId | null;
}

export interface IProduct extends Document {
  _id?: string;
  name: string;
  category: ICategory | null;
  slug?: string;
  description: string;
  price: number;
  discount?: number;
  variants?: productVariant[] | null;
  sold: number;
  tags?: string[];
  isActive?: boolean;
  brand?: string;
  reviews?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface productVariant {
  size: string,
  color: string,
  sku: string,
  stock: number,
  images: string[],
};

export interface IMedia extends Document {
  filename?: string;
  url: string;
  filepath?: string;
  format?: number;
  size?: string;
  createdAt?: Date;
  updatedAt?: Date;
}