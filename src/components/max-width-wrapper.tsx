import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export const MaxWidthWrapper = ({
  children,
  classNames,
}: {
  children: ReactNode;
  classNames?: string;
}) => {
  return (
    <div className={cn("max-w-[1050px] w-full mx-auto px-4", classNames)}>
      {children}
    </div>
  );
};
