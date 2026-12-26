import { NativeButton } from "@/components/native/NativeButton";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAuth } from "@/hooks/useAuth";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { AppleMaps, GoogleMaps, type CameraMoveEvent } from "expo-maps";
import { Redirect, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Path, Polygon } from "react-native-svg";

const MIN_CONFIRM_ZOOM = 14.5;

export default function DeliveryAddressScreen() {
  const insets = useSafeAreaInsets();
  const { isDark, theme } = useAppTheme();
  const { t } = useLanguage();
  const { selectedCountry } = useCountry();
  const { setSavedLocation, signIn } = useAuth();

  const appleMapRef = useRef<AppleMaps.MapView>(null);
  const googleMapRef = useRef<GoogleMaps.MapView>(null);

  const [zoom, setZoom] = useState(10.5);
  const [coords, setCoords] = useState(
    selectedCountry?.coordinates ?? { latitude: 25.2854, longitude: 51.531 },
  );
  const [isSatellite, setIsSatellite] = useState(false);

  if (!selectedCountry) {
    return <Redirect href="/onboarding/country" />;
  }

  const isZoomedIn = zoom >= MIN_CONFIRM_ZOOM;
  const iconColor = isDark ? "#F5F5F5" : "#222222";

  const handleCameraMove = (event: CameraMoveEvent) => {
    setZoom(event.zoom);
    if (
      event.coordinates.latitude != null &&
      event.coordinates.longitude != null
    ) {
      setCoords({
        latitude: event.coordinates.latitude,
        longitude: event.coordinates.longitude,
      });
    }
  };

  const handleCenterOnLocation = () => {
    const target = {
      coordinates: selectedCountry.coordinates,
      zoom: 16,
    };
    if (Platform.OS === "ios") {
      appleMapRef.current?.setCameraPosition(target);
    } else if (Platform.OS === "android") {
      googleMapRef.current?.setCameraPosition(target);
    }
    setZoom(16);
  };

  const handleConfirm = () => {
    if (!isZoomedIn) {
      return;
    }
    setSavedLocation({
      latitude: coords.latitude,
      longitude: coords.longitude,
      label: t(`cities.${selectedCountry.code}`),
    });
    signIn();
  };

  return (
    <View className="flex-1 bg-background">
      <StatusBar style={isDark ? "light" : "dark"} />

      <View
        className="flex-row items-center justify-between bg-surface px-4 pb-3 border-b border-divider"
        style={{ paddingTop: insets.top + 8 }}
      >
        <View className="flex-row items-center gap-3">
          <Pressable
            onPress={() => router.back()}
            className="h-10 w-10 items-center justify-center rounded-full border border-border bg-surface active:bg-surface-secondary"
          >
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Path
                d="M18 6L6 18M6 6l12 12"
                stroke={iconColor}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </Svg>
          </Pressable>

          <Text className="font-semibold text-lg text-foreground">
            {t("onboarding.deliveryAddressTitle")}
          </Text>
        </View>

        <Pressable
          onPress={handleCenterOnLocation}
          className="h-10 w-10 items-center justify-center rounded-full border border-border bg-surface active:bg-surface-secondary"
        >
          <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
            <Circle
              cx={11}
              cy={11}
              r={7}
              stroke={iconColor}
              strokeWidth={2}
            />
            <Path
              d="M20 20l-3.5-3.5"
              stroke={iconColor}
              strokeWidth={2}
              strokeLinecap="round"
            />
          </Svg>
        </Pressable>
      </View>

      <View className="relative flex-1">
        {Platform.OS === "ios" ? (
          <AppleMaps.View
            ref={appleMapRef}
            style={{ flex: 1 }}
            cameraPosition={{
              coordinates: selectedCountry.coordinates,
              zoom: 10.5,
            }}
            properties={{
              mapType: isSatellite
                ? AppleMaps.MapType.HYBRID
                : AppleMaps.MapType.STANDARD,
            }}
            uiSettings={{
              compassEnabled: false,
              myLocationButtonEnabled: false,
              scaleBarEnabled: false,
            }}
            onCameraMove={handleCameraMove}
          />
        ) : Platform.OS === "android" ? (
          <GoogleMaps.View
            ref={googleMapRef}
            style={{ flex: 1 }}
            cameraPosition={{
              coordinates: selectedCountry.coordinates,
              zoom: 10.5,
            }}
            properties={{
              mapType: isSatellite
                ? GoogleMaps.MapType.HYBRID
                : GoogleMaps.MapType.NORMAL,
            }}
            uiSettings={{
              compassEnabled: false,
              myLocationButtonEnabled: false,
              zoomControlsEnabled: false,
            }}
            onCameraMove={handleCameraMove}
          />
        ) : (
          <View className="flex-1 items-center justify-center bg-surface-secondary">
            <Text className="font-sans text-md text-text-secondary">
              {t(`cities.${selectedCountry.code}`)}
            </Text>
          </View>
        )}

        <View
          pointerEvents="none"
          className="absolute inset-0 items-center justify-center pb-14"
        >
          <View className="items-center mb-2">
            <View className="rounded-xl bg-secondary px-4 py-2.5 shadow-md">
              <Text className="font-medium text-sm text-white text-center">
                {isZoomedIn
                  ? t("onboarding.orderDeliveredHere")
                  : t("onboarding.zoomInPrompt")}
              </Text>
            </View>
            <Svg width={14} height={8} viewBox="0 0 14 8">
              <Polygon points="0,0 14,0 7,8" fill="#292929" />
            </Svg>
          </View>

          <Svg width={36} height={44} viewBox="0 0 36 44">
            <Path
              d="M18 0C8.06 0 0 8.06 0 18c0 12.6 18 26 18 26s18-13.4 18-26C36 8.06 27.94 0 18 0z"
              fill={theme.colors.primary}
            />
            <Circle cx={18} cy={18} r={6.5} fill="#FFFFFF" />
          </Svg>
          <View className="h-1.5 w-3 rounded-full bg-black/30 -mt-0.5" />
        </View>

        <View className="absolute bottom-4 right-4 gap-3">
          <Pressable
            onPress={handleCenterOnLocation}
            className="h-11 w-11 items-center justify-center rounded-full bg-surface shadow-md active:opacity-80"
          >
            <Svg width={18} height={18} viewBox="0 0 24 24" fill={iconColor}>
              <Polygon points="3,11 22,2 13,21 11,13" />
            </Svg>
          </Pressable>

          <Pressable
            onPress={() => setIsSatellite((prev) => !prev)}
            className="h-11 w-11 items-center justify-center rounded-full bg-surface shadow-md active:opacity-80"
          >
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Path
                d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z"
                stroke={iconColor}
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <Path
                d="M8 2v16M16 6v16"
                stroke={iconColor}
                strokeWidth={1.8}
              />
            </Svg>
          </Pressable>
        </View>
      </View>

      <View
        className="bg-surface px-5 pt-4 border-t border-divider gap-3"
        style={{ paddingBottom: insets.bottom + 16 }}
      >
        {isZoomedIn && (
          <View className="flex-row items-center gap-2.5">
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Path
                d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                stroke={iconColor}
                strokeWidth={2}
              />
              <Circle
                cx={12}
                cy={10}
                r={3}
                stroke={iconColor}
                strokeWidth={2}
              />
            </Svg>
            <Text className="font-medium text-base text-foreground">
              {t(`cities.${selectedCountry.code}`)}
            </Text>
          </View>
        )}

        <NativeButton
          label={t("onboarding.confirmPinLocation")}
          disabled={!isZoomedIn}
          onPress={handleConfirm}
        />
      </View>
    </View>
  );
}
