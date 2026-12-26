import Svg, { G, Path, Rect } from "react-native-svg";

const ORANGE = "#FF5A00";
const MAROON = "#3D0A14";
const CREAM = "#FAF6F3";

export function DeliveryHeroIllustration() {
  return (
    <Svg width="100%" height={240} viewBox="0 0 390 240">
      <G fill={ORANGE}>
        <Rect x={58} y={-8} width={10} height={46} transform="rotate(-24 58 15)" />
        <Rect x={152} y={-10} width={10} height={44} transform="rotate(-8 152 12)" />
        <Rect x={264} y={-8} width={10} height={48} transform="rotate(14 264 16)" />
        <Rect x={346} y={6} width={10} height={46} transform="rotate(38 346 29)" />
        <Rect x={12} y={48} width={48} height={10} transform="rotate(26 36 53)" />
        <Rect x={338} y={88} width={52} height={10} transform="rotate(-12 364 93)" />
        <Rect x={-8} y={118} width={54} height={10} transform="rotate(-4 19 123)" />
        <Rect x={336} y={154} width={48} height={10} transform="rotate(24 360 159)" />
        <Rect x={24} y={176} width={44} height={10} transform="rotate(-26 46 181)" />
      </G>

      <G transform="translate(178, 36) rotate(8)">
        <Path
          d="M28 18 V4 C28 0 32 -2 36 0 L52 0 C56 -2 60 0 60 4 V18"
          fill="none"
          stroke={MAROON}
          strokeWidth={8}
        />
        <Path
          d="M46 16 V6 C46 2 50 0 54 2 L68 2 C72 0 76 2 76 6 V18"
          fill="none"
          stroke={MAROON}
          strokeWidth={8}
        />

        <Path
          d="M8 22 L92 18 L108 116 L6 126 Z"
          fill={ORANGE}
        />

        <Path
          d="M24 58 C24 44 38 38 52 38 C66 38 80 44 80 58 Z"
          fill={CREAM}
        />
        <Path
          d="M22 65 Q30 61 38 65 T54 65 T70 65 T82 65"
          fill="none"
          stroke={MAROON}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <Rect x={23} y={73} width={58} height={7} rx={3.5} fill={MAROON} />
        <Path
          d="M25 85 H79 C79 92 71 96 52 96 C33 96 25 92 25 85 Z"
          fill={CREAM}
        />
      </G>

      <G transform="translate(114, 96) rotate(-14)">
        <Rect x={14} y={-24} width={6} height={18} rx={2} fill={ORANGE} transform="rotate(-14 17 -15)" />
        <Rect x={42} y={-22} width={6} height={18} rx={2} fill={ORANGE} transform="rotate(20 45 -13)" />

        <Rect x={0} y={0} width={66} height={108} rx={14} fill={MAROON} />
        <Rect x={8} y={10} width={50} height={86} rx={8} fill={ORANGE} />
        <Rect x={25} y={14} width={16} height={4} rx={2} fill={MAROON} />

        <Path
          d="M32 34 V60 C32 65 35 68 40 68 H44 V60 H40.5 C39.5 60 39 59.5 39 58 V46 H44 V39 H39 V34 Z"
          fill="#FFFFFF"
        />
      </G>
    </Svg>
  );
}
