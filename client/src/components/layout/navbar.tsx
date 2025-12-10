import Link from "next/link";
// import logo from "../../../public/images/logo/logo.png";
// import Image from "next/image";
import { Handbag, Search } from "lucide-react";
import MenuItems from "./menu-items";
import { getAllCategories } from "@/fetch-api/category";
import { Button } from "../ui/button";
import UserCard from "./user-card";
import { SITE_NAME } from "@/lib/secret";
import { getUser } from "@/fetch-api/user";
import { ToggleTheme } from "../theme-provider";

const Navbar = async () => {
  const { data } = await getAllCategories();
  const userData = await getUser();

  return (
    <header className="w-full h-full bg-card z-50 sticky top-0 border-b">
      <nav className="container w-full mx-auto px-10 md:h-[4.5rem] h-16 flex items-center justify-between">
        <div className="">
          <Link href="/" className="lg:text-4xl text-3xl font-semibold uppercase">
            {/* <Image
              src={logo}
              alt={SITE_NAME}
              width={200}
              height={200}
              className="w-full h-full object-center dark:invert"
            /> */}
            {SITE_NAME}
          </Link>
        </div>

        {/* <!-- Desktop Menu --> */}
        <MenuItems categories={data?.payload?.categories || []} className="max-lg:hidden" />

        <div className="flex items-center md:gap-x-4 gap-x-1">
          <Button variant="ghost" size="icon" className="rounded-full align-middle">
            <Search className="size-6" />
          </Button>
          <ToggleTheme />
          <Link href={"#"} className="max-lg:hidden">
            <Button variant="ghost" size="icon" className="rounded-full align-middle">
              <Handbag className="size-6" />
            </Button>
          </Link>
          <UserCard user={userData?.data?.payload?.user} className="max-lg:hidden" />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
