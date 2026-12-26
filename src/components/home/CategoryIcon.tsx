import type { HomeCategoryId } from "@/constants/home";
import { Text, View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";

export function CategoryIcon({ id }: { id: HomeCategoryId }) {
  switch (id) {
    case "food":
      return (
        <Svg width={44} height={44} viewBox="0 0 44 44">
          <Path
            d="M8 22c0-7 6-11 14-11s14 4 14 11H8z"
            fill="#F4A236"
          />
          <Circle cx={16} cy={16} r={1} fill="#FFF2D6" />
          <Circle cx={22} cy={14.5} r={1} fill="#FFF2D6" />
          <Circle cx={28} cy={16} r={1} fill="#FFF2D6" />
          <Path
            d="M7 24.5q4-2 7.5 0t7.5 0 7.5 0 7.5 0"
            fill="none"
            stroke="#34A853"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <Rect x={8} y={26.5} width={28} height={4.5} rx={2.2} fill="#6D3B1E" />
          <Path
            d="M9 32.5h26c0 3-3 5-13 5s-13-2-13-5z"
            fill="#E5922A"
          />
        </Svg>
      );
    case "mart":
      return (
        <View className="items-center justify-center gap-0.5">
          <View className="rounded bg-primary px-1.5 py-0.5">
            <Text className="font-extrabold text-white" style={{ fontSize: 10, lineHeight: 12 }}>
              talabat
            </Text>
          </View>
          <View className="rounded bg-primary px-2 py-0.5">
            <Text className="font-extrabold text-white" style={{ fontSize: 10, lineHeight: 12 }}>
              mart
            </Text>
          </View>
        </View>
      );
    case "groceries":
      return (
        <Svg width={44} height={44} viewBox="0 0 44 44">
          <Circle cx={16} cy={15} r={5} fill="#34A853" />
          <Circle cx={27} cy={15} r={5} fill="#E53935" />
          <Rect x={20} y={8} width={4} height={11} rx={2} fill="#FF9800" />
          <Path d="M10 18h24l-2.5 19h-19L10 18z" fill="#D9985A" />
          <Path d="M10 18h24l-.6 4H10.6L10 18z" fill="#C48345" />
        </Svg>
      );
    case "pharmacies":
      return (
        <Svg width={44} height={44} viewBox="0 0 44 44">
          <Rect x={14} y={9} width={16} height={5} rx={1.5} fill="#E8E8E8" />
          <Rect x={12} y={14} width={20} height={22} rx={3} fill="#FF9800" />
          <Rect x={12} y={20} width={20} height={10} fill="#FFFFFF" />
          <Rect x={20} y={22} width={4} height={6} fill="#FF5A00" />
          <Rect x={18} y={24} width={8} height={2} fill="#FF5A00" />
        </Svg>
      );
    case "stores":
      return (
        <Svg width={44} height={44} viewBox="0 0 44 44">
          <Path
            d="M8 18l3-9h22l3 9v3a4 4 0 0 1-8 0 4 4 0 0 1-8 0 4 4 0 0 1-8 0 4 4 0 0 1-4-3z"
            fill="#FF5A00"
          />
          <Rect x={11} y={23} width={22} height={13} rx={2} fill="#3D0A14" />
          <Rect x={18} y={27} width={8} height={9} rx={1} fill="#FFE1D2" />
        </Svg>
      );
    case "flowers":
      return (
        <Svg width={44} height={44} viewBox="0 0 44 44">
          <Path d="M15 24l7 13 7-13H15z" fill="#F2C6A0" />
          <Circle cx={16} cy={17} r={5} fill="#FF6B81" />
          <Circle cx={28} cy={17} r={5} fill="#FFA502" />
          <Circle cx={22} cy={13} r={5.5} fill="#FF4757" />
          <Circle cx={22} cy={20} r={4.5} fill="#9B59B6" />
          <Circle cx={22} cy={13} r={2} fill="#FFEAA7" />
        </Svg>
      );
    case "electronics":
      return (
        <Svg width={44} height={44} viewBox="0 0 44 44">
          <Path
            d="M11 25v-3a11 11 0 0 1 22 0v3"
            fill="none"
            stroke="#222222"
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <Rect x={8} y={22} width={6} height={12} rx={3} fill="#222222" />
          <Rect x={30} y={22} width={6} height={12} rx={3} fill="#222222" />
          <Rect x={12} y={25} width={2} height={6} rx={1} fill="#FF5A00" />
          <Rect x={30} y={25} width={2} height={6} rx={1} fill="#FF5A00" />
        </Svg>
      );
    case "more":
      return (
        <Svg width={36} height={36} viewBox="0 0 36 36" fill="none">
          <Rect
            x={5}
            y={5}
            width={11}
            height={11}
            rx={3}
            stroke="#FF5A00"
            strokeWidth={2.2}
          />
          <Rect
            x={20}
            y={5}
            width={11}
            height={11}
            rx={3}
            stroke="#FF5A00"
            strokeWidth={2.2}
          />
          <Rect
            x={5}
            y={20}
            width={11}
            height={11}
            rx={3}
            stroke="#FF5A00"
            strokeWidth={2.2}
          />
          <Rect
            x={20}
            y={20}
            width={11}
            height={11}
            rx={3}
            stroke="#FF5A00"
            strokeWidth={2.2}
          />
        </Svg>
      );
  }
}
