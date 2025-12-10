"use client";
import { IUser } from "@/types";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { cn, getFirstCharFromWords } from "@/lib/utils";
import { Button } from "../ui/button";
import { dashboardMenu } from "@/constant/dashboard-menu";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { usePathname } from "next/navigation";
import { useLogoutMutation } from "@/store/api/auth";
import { useEffect } from "react";
import { toast } from "sonner";
import LoadingPage from "../loading/loading-page";

type SidebarProps = { user: IUser; containerClass?: string; className?: string };

const DashboardSidebar = ({ user, className, containerClass }: SidebarProps) => {
  const [logout, { isLoading, isError, isSuccess, error }] = useLogoutMutation();
  const pathname = usePathname();

  useEffect(() => {
    if (isSuccess) window.location.reload();
    if (isError) toast.error((error as any)?.data?.message);
  }, [isLoading, isError, isSuccess, error]);

  if (isLoading) return <LoadingPage />;

  return (
    <aside className={cn("sm:min-w-72 min-w-full h-[calc(100vh-72px)] sticky top-[72px] lg:py-5", containerClass)}>
      <div
        className={cn("h-full overflow-hidden rounded-md bg-card lg:border flex flex-col justify-between", className)}
      >
        <div>
          <div className="flex items-center gap-3 p-5 bg-primary dark:bg-background text-background">
            <Avatar className="ring ring-gray-400 size-12">
              {/* <AvatarImage src="https://github.com/shadcn.png" /> */}
              <AvatarFallback className="text-primary">{getFirstCharFromWords(user?.name)}</AvatarFallback>
            </Avatar>
            <div className="text-primary-foreground dark:text-primary">
              <p className="text-base text-muted dark:text-muted-foreground font-normal">Welcome!</p>
              <h4 className="text-lg font-medium">{user?.name || "N/A"}</h4>
            </div>
          </div>
          <ul className="p-5 max-lg:px-4 space-y-1 h-full overflow-y-auto scrollbar-sm">
            {dashboardMenu.map((item, i) => (
              <li key={i}>
                <Button
                  variant={pathname === item.path ? "default" : "ghost"}
                  className="w-full justify-start hover:bg-primary hover:text-background dark:hover:text-primary"
                  asChild
                >
                  <Link href={item?.path}>
                    {<item.icon className="size-5" />}
                    {item?.label}
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-5">
          <Button
            onClick={() => logout(null)}
            disabled={isLoading}
            variant={"ghost"}
            className="w-full justify-start hover:bg-primary hover:text-background dark:hover:text-primary"
          >
            <LogOut className="size-5" />
            Logout
          </Button>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;
