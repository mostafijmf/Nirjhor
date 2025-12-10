import { ROUTES } from "@/lib/routes";
import { redirect } from "next/navigation";

const Dashboard = () => {
  redirect(ROUTES.dashboard.profile);
};

export default Dashboard;
