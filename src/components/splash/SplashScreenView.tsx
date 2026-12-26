import { useEffect } from "react";
import { Text, View } from "react-native";
import Animated, {
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Polygon } from "react-native-svg";

const SPLASH_BG = "#FF5A00";
const BANNER_COLOR = "#3D0A14";
const DOT_COUNT = 3;

function AnimatedDot({ index }: { index: number }) {
  const opacity = useSharedValue(0.4);
  const scale = useSharedValue(0.85);

  useEffect(() => {
    const delay = index * 180;
    opacity.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 380 }),
          withTiming(0.4, { duration: 380 }),
        ),
        -1,
        false,
      ),
    );
    scale.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1.15, { duration: 380 }),
          withTiming(0.85, { duration: 380 }),
        ),
        -1,
        false,
      ),
    );
  }, [index, opacity, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      style={[
        {
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: "#FFFFFF",
        },
        animatedStyle,
      ]}
    />
  );
}

export function SplashScreenView() {
  const insets = useSafeAreaInsets();

  return (
    <Animated.View
      exiting={FadeOut.duration(300)}
      style={{
        flex: 1,
        backgroundColor: SPLASH_BG,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      }}
    >
      <View className="flex-1 items-center justify-between py-6">
        <View className="h-6" />

        <View className="items-center justify-center">
          <Svg width={272} height={74} viewBox="0 0 272 74">
            <Polygon
              points="0,9 98,0 272,3 272,66 102,68 6,74"
              fill={BANNER_COLOR}
            />
          </Svg>
          <View className="absolute inset-0 items-center justify-center pb-0.5">
            <Text
              className="font-extrabold text-white tracking-tight"
              style={{ fontSize: 44, lineHeight: 50 }}
            >
              talabat
            </Text>
          </View>
        </View>

        <View className="flex-row items-center gap-3 pb-4">
          {Array.from({ length: DOT_COUNT }, (_, index) => (
            <AnimatedDot key={index} index={index} />
          ))}
        </View>
      </View>
    </Animated.View>
  );
}
