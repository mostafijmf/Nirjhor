"use client";
import { AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";

const ErrorPage = ({ error, reset }: { error: (Error & { digest?: string }) | string; reset?: () => void }) => {
  const router = useRouter();

  return (
    <div className="flex flex-col mb-4">
      <div className="flex grow items-center px-6 xl:px-10 py-8">
        <div className="mx-auto text-center">
          <h2 className="text-[22px] font-bold leading-normal text-gray-1000 lg:text-3xl">Something went wrong</h2>

          <p className="text-xl text-red-500 flex gap-2">
            <AlertCircle />
            {typeof error === "string" ? error : error?.message}
          </p>
          <button className="mt-8 h-12 px-4 xl:h-14 xl:px-6" onClick={() => (reset ? reset() : router.refresh())}>
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
