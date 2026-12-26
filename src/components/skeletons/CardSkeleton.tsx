import { cn } from "@/utils/cn";
import { View } from "react-native";
import { SkeletonBox } from "./SkeletonBox";

export interface CardSkeletonProps {
  className?: string;
  showImage?: boolean;
}

export function CardSkeleton({
  className,
  showImage = true,
}: CardSkeletonProps) {
  return (
    <View
      className={cn(
        "bg-surface border border-border rounded-xl p-4 gap-3",
        className,
      )}
    >
      {showImage && <SkeletonBox className="h-36 w-full rounded-lg" />}
      <View className="gap-2">
        <SkeletonBox className="h-5 w-3/4 rounded-md" />
        <SkeletonBox className="h-4 w-1/2 rounded-md" />
      </View>
      <View className="flex-row items-center justify-between pt-1">
        <SkeletonBox className="h-4 w-20 rounded-full" />
        <SkeletonBox className="h-4 w-16 rounded-full" />
      </View>
    </View>
  );
}
