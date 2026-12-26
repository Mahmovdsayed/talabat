import {
  DeliveryPromoAccessory,
  FreeDeliveriesSheet,
} from "@/components/home/DeliveryPromoAccessory";
import { ViewCartAccessory } from "@/components/home/ViewCartAccessory";
import { OrderTrackerAccessory } from "@/components/orders/OrderTrackerAccessory";
import { OrderTrackerSheet } from "@/components/orders/OrderTrackerSheet";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useCart } from "@/hooks/useCart";
import { useLanguage } from "@/hooks/useLanguage";
import { router, usePathname } from "expo-router";
import { NativeTabs } from "expo-router/native-tabs";
import { useState } from "react";

export default function TabsLayout() {
  const { theme } = useAppTheme();
  const { t } = useLanguage();
  const { totalItems, activeOrder } = useCart();
  const pathname = usePathname();
  const [isPromoOpen, setIsPromoOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);

  const isHomeTab = pathname === "/" || pathname.endsWith("/home");
  const isOrdersTab = pathname.endsWith("/orders");

  const showCartAccessory = totalItems > 0;
  const showTrackerAccessory = isOrdersTab && !showCartAccessory;
  const showPromoAccessory = isHomeTab && !showCartAccessory;
  const showAccessory =
    showCartAccessory || showTrackerAccessory || showPromoAccessory;

  const trackerStoreName = activeOrder?.storeName ?? "100 Coffee";

  return (
    <>
      <NativeTabs
        backgroundColor={theme.colors.surface}
        tintColor={theme.colors.primary}
        iconColor={{
          default: theme.colors.textTertiary,
          selected: theme.colors.primary,
        }}
        labelStyle={{
          default: {
            color: theme.colors.textTertiary,
            fontFamily: theme.fonts.medium,
            fontSize: 11,
          },
          selected: {
            color: theme.colors.text,
            fontFamily: theme.fonts.semiBold,
            fontSize: 11,
          },
        }}
      >
        {showAccessory && (
          <NativeTabs.BottomAccessory>
            {showCartAccessory ? (
              <ViewCartAccessory onPress={() => router.push("/cart")} />
            ) : showTrackerAccessory ? (
              <OrderTrackerAccessory
                storeName={trackerStoreName}
                onPress={() => setIsTrackerOpen(true)}
              />
            ) : (
              <DeliveryPromoAccessory onPress={() => setIsPromoOpen(true)} />
            )}
          </NativeTabs.BottomAccessory>
        )}

        <NativeTabs.Trigger name="home">
          <NativeTabs.Trigger.Icon
            sf={{ default: "house", selected: "house.fill" }}
            md="home"
          />
          <NativeTabs.Trigger.Label>{t("tabs.home")}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="orders">
          <NativeTabs.Trigger.Icon
            sf={{ default: "receipt", selected: "receipt.fill" }}
            md="receipt_long"
          />
          <NativeTabs.Trigger.Label>
            {t("tabs.orders")}
          </NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="pay">
          <NativeTabs.Trigger.Icon
            sf={{ default: "wallet.bifold", selected: "wallet.bifold.fill" }}
            md="account_balance_wallet"
          />
          <NativeTabs.Trigger.Label>{t("tabs.pay")}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="account">
          <NativeTabs.Trigger.Icon
            sf={{ default: "person", selected: "person.fill" }}
            md="person"
          />
          <NativeTabs.Trigger.Label>
            {t("tabs.account")}
          </NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      </NativeTabs>

      <FreeDeliveriesSheet
        isPresented={isPromoOpen}
        onClose={() => setIsPromoOpen(false)}
      />

      <OrderTrackerSheet
        isPresented={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
        storeName={trackerStoreName}
        placedAt={activeOrder?.placedAt}
      />
    </>
  );
}
