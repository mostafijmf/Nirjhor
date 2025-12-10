export interface ICategory {
  _id?: string;
  name: string;
  slug: string;
  thumbnail?: string;
  subCategory: ICategory[] | null;
  parentCategory: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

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
  wishlist?: IWishlist[];
  cart?: ICart[];
  isGoogle: boolean;
  isFacebook: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ICart {
  productId: string;
  quantity: number;
  color: object;
  size: string;
  addedAt: Date;
}

export interface IWishlist {
  _id: string;
  productId: string;
  addedAt: Date
}