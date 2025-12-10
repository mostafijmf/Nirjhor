"use client";
import { LogOut, User } from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "../ui/dropdown-menu";
import Link from "next/link";
import { IUser } from "@/types";
import { ROUTES } from "@/lib/routes";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { getFirstCharFromWords } from "@/lib/utils";
import { dashboardMenu } from "@/constant/dashboard-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";
import DashboardSidebar from "../dashboard/dashboard-sidebar";
import { useLogoutMutation } from "@/store/api/auth";
import { useEffect } from "react";
import { toast } from "sonner";
import LoadingPage from "../loading/loading-page";

type UserCardProps = { user: IUser; className?: string };

const UserCard = ({ user, className }: UserCardProps) => {
  const [logout, { isLoading, isError, isSuccess, error }] = useLogoutMutation();

  useEffect(() => {
    if (isSuccess) window.location.reload();
    if (isError) toast.error((error as any)?.data?.message);
  }, [isLoading, isError, isSuccess, error]);

  if (isLoading) return <LoadingPage />;

  return (
    <div className={className}>
      {user ? (
        <>
          <Sheet>
            <SheetTrigger className="lg:hidden" asChild>
              <Button variant="ghost" size="icon" className="rounded-full align-middle">
                <User className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent className="p-0" closeClass="text-primary-foreground dark:text-primary" side="right">
              <SheetHeader className="p-0 m-0">
                <SheetTitle className="sr-only" />
                <DashboardSidebar user={user} className="rounded-none" containerClass="h-screen" />
              </SheetHeader>
            </SheetContent>
          </Sheet>

          <DropdownMenu>
            <DropdownMenuTrigger asChild className="max-lg:hidden">
              <Button variant="ghost" size="icon" className="rounded-full align-middle">
                <User className="size-6" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-xs p-0 pb-1">
              <DropdownMenuLabel className="p-5 flex items-center gap-3">
                <Avatar className="ring ring-border size-12">
                  {/* <AvatarImage src="https://github.com/shadcn.png" /> */}
                  <AvatarFallback>{getFirstCharFromWords(user?.name)}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="text-lg">{user?.name || "N/A"}</h4>
                  <p className="text-sm text-muted-foreground font-normal">{user?.email || user?.phone || "N/A"}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div>
                {dashboardMenu.slice(0, 3).map((item, i) => (
                  <DropdownMenuItem key={i} asChild className="rounded-none text-base px-5 py-2.5 gap-2.5">
                    <Link href={item.path}>
                      <item.icon className="size-5" />
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => logout(null)} className="rounded-none text-base px-5 py-2.5 gap-2.5">
                <LogOut className="size-5" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </>
      ) : (
        <Button variant="ghost" size="icon" className="rounded-full align-middle" asChild>
          <Link href={ROUTES.login}>
            <User className="size-6" />
          </Link>
        </Button>
      )}
    </div>
  );
};

export default UserCard;
