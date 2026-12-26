import { cn } from "@/utils/cn";
import { Skeleton, type SkeletonProps } from "heroui-native";

export interface SkeletonBoxProps extends SkeletonProps {
  className?: string;
}

export function SkeletonBox({
  className,
  variant = "shimmer",
  ...props
}: SkeletonBoxProps) {
  return (
    <Skeleton
      variant={variant}
      className={cn("bg-skeleton rounded-md", className)}
      {...props}
    />
  );
}
