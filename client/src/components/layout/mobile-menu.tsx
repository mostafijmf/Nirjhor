import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight, TextAlignJustify } from "lucide-react";
import { ICategory } from "@/types";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { backToPrevCategory, expandCategory } from "@/store/slices/categorySlice";
import { AnimatePresence, motion } from "motion/react";

const MobileMenu = ({ categories }: { categories: ICategory[] }) => {
  const { parentNames, categoryStack, direction } = useSelector((state: RootState) => state.mobile_menu);
  const dispatch = useDispatch();

  const currentLevel = categoryStack.length;

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <Sheet>
      <SheetTrigger className="lg:hidden" asChild>
        <Button variant="ghost" size="icon" className="rounded-full align-middle">
          <TextAlignJustify className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent className="px-4" closeClass="" side="left">
        <SheetHeader>
          <SheetTitle>
            {parentNames?.length > 0 ? (
              <button
                onClick={() => dispatch(backToPrevCategory())}
                className="flex items-center gap-1 cursor-pointer text-xl hover:opacity-50 duration-200"
              >
                <ChevronLeft className="size-6" /> {parentNames[0]}
              </button>
            ) : (
              <span className="text-2xl">Category</span>
            )}
          </SheetTitle>
        </SheetHeader>
        <div className="relative overflow-hidden py-4 px-4">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.ul
              key={currentLevel}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.15 }}
              className="space-y-5 text-foreground"
            >
              {(categoryStack?.length > 0 ? categoryStack[0] : categories).map((category, i) => (
                <MobileMenuList key={i} category={category} />
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileMenu;

const MobileMenuList = ({ category }: { category: ICategory }) => {
  const subCategory = category?.subCategory && category?.subCategory?.length > 0 ? category?.subCategory : null;
  const href = "/" + category?.slug;
  const dispatch = useDispatch();

  const handleExpandCat = () => {
    dispatch(
      expandCategory({
        categoryStack: subCategory!,
        parentNames: category?.name,
      })
    );
  };

  return (
    <li>
      {subCategory ? (
        <button
          onClick={handleExpandCat}
          className={
            "w-full flex items-center justify-between gap-x-1 text-xl font-medium cursor-pointer hover:opacity-50 duration-200"
          }
        >
          {category?.name}
          <ChevronRight className="size-6" />
        </button>
      ) : (
        <Link href={href} className={"text-xl font-medium navChildLink"}>
          {category?.name}
        </Link>
      )}
    </li>
  );
};
