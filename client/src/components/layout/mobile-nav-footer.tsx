import { Handbag } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import UserCard from "./user-card";
import { getUser } from "@/fetch-api/user";
import MenuItems from "./menu-items";
import { getAllCategories } from "@/fetch-api/category";

const MobileNavFooter = async () => {
  const userData = await getUser();
  const { data } = await getAllCategories();

  return (
    <div className="lg:hidden sticky bottom-0 bg-background w-full border-t">
      <div className="h-16 flex justify-around items-center">
        <MenuItems categories={data?.payload?.categories || []} className="lg:hidden" />

        <Link href={"#"} className="">
          <Button variant="ghost" size="icon" className="rounded-full align-middle">
            <Handbag className="size-6" />
          </Button>
        </Link>
        <UserCard user={userData?.data?.payload?.user} />
      </div>
    </div>
  );
};

export default MobileNavFooter;
