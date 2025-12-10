import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import Footer from "@/components/layout/footer";
import MobileNavFooter from "@/components/layout/mobile-nav-footer";
import Navbar from "@/components/layout/navbar";
import { getUser } from "@/fetch-api/user";
import { IUser } from "@/types";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const { data } = await getUser();
  const user: IUser = data?.payload?.user;

  return (
    <>
      <Navbar />
      <main className="bg-muted dark:bg-background">
        <div className="container w-full mx-auto flex lg:gap-3">
          <DashboardSidebar user={user} containerClass="max-lg:hidden" />
          <div className="w-full">{children}</div>
        </div>
      </main>
      <Footer />
      <MobileNavFooter />
    </>
  );
};

export default DashboardLayout;
