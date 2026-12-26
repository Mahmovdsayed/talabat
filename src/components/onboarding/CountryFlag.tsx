import type { CountryCode } from "@/types/country";
import Svg, {
  Circle,
  ClipPath,
  Defs,
  G,
  Path,
  Polygon,
  Rect,
} from "react-native-svg";

interface CountryFlagProps {
  code: CountryCode;
  size?: number;
}

function FlagContent({ code }: { code: CountryCode }) {
  switch (code) {
    case "kw":
      return (
        <>
          <Rect x={0} y={0} width={32} height={10.7} fill="#007A3D" />
          <Rect x={0} y={10.7} width={32} height={10.6} fill="#FFFFFF" />
          <Rect x={0} y={21.3} width={32} height={10.7} fill="#CE1126" />
          <Polygon points="0,0 11,10.7 11,21.3 0,32" fill="#000000" />
        </>
      );
    case "sa":
      return (
        <>
          <Rect x={0} y={0} width={32} height={32} fill="#006C35" />
          <Rect x={7} y={11} width={18} height={3} rx={1.5} fill="#FFFFFF" />
          <Rect x={8} y={18} width={16} height={2} rx={1} fill="#FFFFFF" />
          <Polygon points="24,18 27,19 24,20" fill="#FFFFFF" />
        </>
      );
    case "bh":
      return (
        <>
          <Rect x={0} y={0} width={32} height={32} fill="#CE1126" />
          <Polygon
            points="0,0 10,0 14,3.2 10,6.4 14,9.6 10,12.8 14,16 10,19.2 14,22.4 10,25.6 14,28.8 10,32 0,32"
            fill="#FFFFFF"
          />
        </>
      );
    case "ae":
      return (
        <>
          <Rect x={0} y={0} width={32} height={10.7} fill="#00732F" />
          <Rect x={0} y={10.7} width={32} height={10.6} fill="#FFFFFF" />
          <Rect x={0} y={21.3} width={32} height={10.7} fill="#000000" />
          <Rect x={0} y={0} width={10} height={32} fill="#FF0000" />
        </>
      );
    case "om":
      return (
        <>
          <Rect x={0} y={0} width={32} height={10.7} fill="#FFFFFF" />
          <Rect x={0} y={10.7} width={32} height={10.6} fill="#DB161B" />
          <Rect x={0} y={21.3} width={32} height={10.7} fill="#008000" />
          <Rect x={0} y={0} width={11} height={32} fill="#DB161B" />
          <Circle cx={5.5} cy={8} r={2.2} fill="#FFFFFF" />
        </>
      );
    case "qa":
      return (
        <>
          <Rect x={0} y={0} width={32} height={32} fill="#8D1B3D" />
          <Polygon
            points="0,0 10,0 14,3.2 10,6.4 14,9.6 10,12.8 14,16 10,19.2 14,22.4 10,25.6 14,28.8 10,32 0,32"
            fill="#FFFFFF"
          />
        </>
      );
    case "jo":
      return (
        <>
          <Rect x={0} y={0} width={32} height={10.7} fill="#000000" />
          <Rect x={0} y={10.7} width={32} height={10.6} fill="#FFFFFF" />
          <Rect x={0} y={21.3} width={32} height={10.7} fill="#007A3D" />
          <Polygon points="0,0 15,16 0,32" fill="#CE1126" />
          <Circle cx={5} cy={16} r={1.8} fill="#FFFFFF" />
        </>
      );
    case "eg":
      return (
        <>
          <Rect x={0} y={0} width={32} height={10.7} fill="#CE1126" />
          <Rect x={0} y={10.7} width={32} height={10.6} fill="#FFFFFF" />
          <Rect x={0} y={21.3} width={32} height={10.7} fill="#000000" />
          <Path d="M14.2 13.5h3.6l-.8 5h-2z" fill="#C09300" />
        </>
      );
    case "iq":
      return (
        <>
          <Rect x={0} y={0} width={32} height={10.7} fill="#CE1126" />
          <Rect x={0} y={10.7} width={32} height={10.6} fill="#FFFFFF" />
          <Rect x={0} y={21.3} width={32} height={10.7} fill="#000000" />
          <Rect x={10} y={14.5} width={12} height={3} rx={1} fill="#007A3D" />
        </>
      );
  }
}

export function CountryFlag({ code, size = 28 }: CountryFlagProps) {
  const clipId = `flag-clip-${code}`;

  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Defs>
        <ClipPath id={clipId}>
          <Circle cx={16} cy={16} r={15.5} />
        </ClipPath>
      </Defs>
      <G clipPath={`url(#${clipId})`}>
        <FlagContent code={code} />
      </G>
      <Circle
        cx={16}
        cy={16}
        r={15.25}
        fill="none"
        stroke="rgba(0,0,0,0.08)"
        strokeWidth={0.5}
      />
    </Svg>
  );
}
