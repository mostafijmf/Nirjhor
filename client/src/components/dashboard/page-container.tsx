import { Fragment, ReactNode } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/routes";

type PageContainerProps = {
  children?: ReactNode;
  title?: string;
  className?: string;
  breadcrumb?: { label: string; path: string } | { label: string; path: string }[];
};

const PageContainer = ({ children, title, className, breadcrumb }: PageContainerProps) => {
  const bread = Array.isArray(breadcrumb)
    ? breadcrumb
    : [{ label: "Home", path: ROUTES.home }, { label: "Dashboard", path: ROUTES.dashboard.dashboard }, breadcrumb];

  const len = bread?.length;

  return (
    <div className={cn("p-5", className)}>
      <h1 className="lg:text-4xl text-2xl font-semibold text-primary mb-2">{title}</h1>
      <Breadcrumb>
        <BreadcrumbList>
          {bread?.map((bread, i) => (
            <Fragment key={i}>
              {i > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {len - 1 !== i ? (
                  <BreadcrumbLink asChild>
                    <Link href={bread?.path!}>{bread?.label}</Link>
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>{bread?.label}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      {children}
    </div>
  );
};

export default PageContainer;
