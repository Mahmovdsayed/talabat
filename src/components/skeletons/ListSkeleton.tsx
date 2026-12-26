import { cn } from "@/utils/cn";
import { View } from "react-native";
import { CardSkeleton } from "./CardSkeleton";

export interface ListSkeletonProps {
  count?: number;
  className?: string;
  showImage?: boolean;
}

export function ListSkeleton({
  count = 3,
  className,
  showImage = true,
}: ListSkeletonProps) {
  return (
    <View className={cn("gap-3", className)}>
      {Array.from({ length: count }, (_, index) => (
        <CardSkeleton key={index} showImage={showImage} />
      ))}
    </View>
  );
}
