import { SkeletonBox } from "@/components/skeletons/SkeletonBox";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function HomeSkeleton() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      className="flex-1 bg-background"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: insets.bottom + 96 }}
    >
      <View
        className="bg-surface-secondary px-5 pb-8 gap-5 rounded-b-3xl"
        style={{ paddingTop: insets.top + 12 }}
      >
        <SkeletonBox className="h-5 w-44 rounded-md" />
        <SkeletonBox className="h-12 w-full rounded-full" />
        <View className="items-center pt-1">
          <SkeletonBox className="h-9 w-44 rounded-lg" />
        </View>
      </View>

      <View className="px-4 pt-6 gap-3">
        <View className="flex-row gap-2.5">
          {Array.from({ length: 4 }, (_, index) => (
            <View key={index} className="flex-1 items-center gap-2">
              <SkeletonBox className="h-20 w-full rounded-2xl" />
              <SkeletonBox className="h-3 w-12 rounded-md" />
            </View>
          ))}
        </View>
        <View className="flex-row gap-2.5">
          {Array.from({ length: 4 }, (_, index) => (
            <View key={index} className="flex-1 items-center gap-2">
              <SkeletonBox className="h-20 w-full rounded-2xl" />
              <SkeletonBox className="h-3 w-12 rounded-md" />
            </View>
          ))}
        </View>
      </View>

      <View className="mt-6 bg-surface-secondary px-4 py-5 gap-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <SkeletonBox className="h-12 w-12 rounded-xl" />
            <View className="gap-2">
              <SkeletonBox className="h-5 w-32 rounded-md" />
              <SkeletonBox className="h-3.5 w-44 rounded-md" />
            </View>
          </View>
          <SkeletonBox className="h-10 w-10 rounded-full" />
        </View>

        <View className="gap-3">
          <SkeletonBox className="h-24 w-full rounded-2xl" />
          <SkeletonBox className="h-24 w-full rounded-2xl" />
        </View>
      </View>

      <View className="px-4 pt-6 gap-3">
        <SkeletonBox className="h-5 w-48 rounded-md" />
        <SkeletonBox className="h-36 w-full rounded-2xl" />
        <View className="flex-row gap-3">
          <SkeletonBox className="h-36 flex-1 rounded-2xl" />
          <SkeletonBox className="h-36 flex-1 rounded-2xl" />
        </View>
      </View>
    </ScrollView>
  );
}
