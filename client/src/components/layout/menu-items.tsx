"use client";
import { cn } from "@/lib/utils";
import { ICategory } from "@/types";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import MobileMenu from "./mobile-menu";

interface MenuItemsProps {
  categories: ICategory[];
  className?: string;
}

const MenuItems = ({ className, categories }: MenuItemsProps) => {
  return (
    <div className={className}>
      <ul className="flex items-center gap-8 max-lg:hidden">
        {categories.map((category, i) => (
          <ItemList key={i} category={category} />
        ))}
      </ul>
      <MobileMenu categories={categories || []} />
    </div>
  );
};

export default MenuItems;

const ItemList = ({ category }: { category: ICategory }) => {
  const [isSubCategory, setIsSubCategory] = useState<ICategory | any>(null);
  const pathname = usePathname();
  const subCategory = category?.subCategory && category?.subCategory?.length > 0 ? category?.subCategory : null;
  const href = "/" + category?.slug;

  return (
    <li>
      <Link
        href={href}
        className={cn("flex items-center gap-x-1 text-lg py-3 z-10 navLink", pathname === href && "active")}
        onMouseEnter={() => setIsSubCategory(subCategory)}
        onMouseLeave={() => setIsSubCategory(null)}
      >
        <span>{category?.name}</span> {subCategory && <ChevronDown className="size-5" />}
      </Link>
      {isSubCategory && subCategory && (
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            onMouseEnter={() => setIsSubCategory(subCategory)}
            onMouseLeave={() => setIsSubCategory(null)}
            className="absolute top-14 left-0 right-0 w-full p-8 shadow bg-card rounded"
          >
            <ul className="xl:max-w-4xl max-w-3xl mx-auto flex flex-wrap justify-between items-start gap-10">
              {isSubCategory?.map((sub: ICategory, j: number) => (
                <li key={j}>
                  <Link
                    href={href + "?cat=" + sub?.slug}
                    className="flex items-center my-3 text-base text-foreground navChildLink"
                  >
                    {sub?.name}
                  </Link>
                  {sub.subCategory && (
                    <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                      {sub.subCategory.map((subItem, k) => (
                        <li key={k}>
                          <Link
                            href={`${href}?cat=${sub?.slug}&cat=${subItem.slug}`}
                            className="flex items-center hover:text-foreground navChildLink"
                          >
                            {subItem?.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      )}
    </li>
  );
};
