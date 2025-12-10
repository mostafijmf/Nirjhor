export const ROUTES = {
  home: "/",
  signup: "/signup",
  login: "/login",
  shop: "/shop",
  products: "/products",
  product: (param: string) => `/product/${param}`,
  termsAndConditions: "/terms-and-conditions",
  privacyPolicy: "/privacy-policy",
  contact: "/contact",
  dashboard: {
    dashboard: "/dashboard",
    profile: "/dashboard/profile",
    myOrders: "/dashboard/my-orders",
    wishlist: "/dashboard/wishlist",
    deleteAccount: "/dashboard/delete-account",
    settings: "/dashboard/settings",
  }
};