import { SkeletonBox } from "@/components/skeletons/SkeletonBox";
import { View } from "react-native";

export function AccountSkeleton() {
  return (
    <View className="flex-1 bg-background px-5 pt-4 gap-6">
      <View className="flex-row items-center justify-between pb-4 border-b border-divider">
        <View className="flex-row items-center gap-3.5">
          <SkeletonBox className="h-12 w-12 rounded-full" />
          <View className="gap-2">
            <SkeletonBox className="h-5 w-28 rounded-md" />
            <SkeletonBox className="h-3.5 w-20 rounded-md" />
          </View>
        </View>
        <SkeletonBox className="h-8 w-8 rounded-full" />
      </View>

      <View className="rounded-2xl border border-border bg-surface p-5 flex-row items-center justify-between gap-4">
        <View className="flex-1 gap-2.5">
          <SkeletonBox className="h-5 w-28 rounded-md" />
          <SkeletonBox className="h-3.5 w-full rounded-md" />
          <SkeletonBox className="h-3.5 w-3/4 rounded-md" />
          <SkeletonBox className="h-9 w-24 rounded-full mt-2" />
        </View>
        <SkeletonBox className="h-20 w-14 rounded-xl" />
      </View>

      <View className="gap-6 pt-2">
        {Array.from({ length: 4 }, (_, index) => (
          <View key={index} className="flex-row items-center gap-4">
            <SkeletonBox className="h-6 w-6 rounded-md" />
            <SkeletonBox className="h-4 w-40 rounded-md" />
          </View>
        ))}
      </View>
    </View>
  );
}
