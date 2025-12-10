import { cn } from "@/lib/utils";
import Loader from "./loader";

const LoadingPage = ({ className }: { className?: string }) => {
  return (
    <div className={cn("w-full h-screen bg-white fixed inset-0 z-[100]", className)}>
      <Loader className={"absolute"} />
    </div>
  );
};

export default LoadingPage;
