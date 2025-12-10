import { ROUTES } from "@/lib/routes";
import { Heart, List, Settings, User, UserX } from "lucide-react";

export const dashboardMenu = [
  {
    label: "Profile",
    path: ROUTES.dashboard.profile,
    icon: User,
  },
  {
    label: "My Orders",
    path: ROUTES.dashboard.myOrders,
    icon: List,
  },
  {
    label: "Wishlist",
    path: ROUTES.dashboard.myOrders,
    icon: Heart,
  },
  {
    label: "Delete Account",
    path: ROUTES.dashboard.deleteAccount,
    icon: UserX,
  },
  // {
  //   label: "Settings",
  //   path: ROUTES.dashboard.settings,
  //   icon: Settings,
  // },
];