import type { ImageProps } from "expo-image";

export type HomeCategoryId =
  | "food"
  | "mart"
  | "groceries"
  | "pharmacies"
  | "stores"
  | "flowers"
  | "electronics"
  | "more";

export interface HomeCategory {
  id: HomeCategoryId;
  badge?: "upTo60" | "fastest";
}

export interface HomeDeal {
  id: string;
  name: string;
  nameAr: string;
  rating: string;
  timeRange: string;
  discount: string;
  image: ImageProps["source"];
  badgeBg?: string;
  badgeTextColor?: string;
}

export interface SupermarketBrand {
  id: string;
  name: string;
  shortName: string;
  bgColor: string;
  textColor: string;
  deliveryTime?: string;
  taglineKey?: "home.freshnessGuaranteed" | "home.talabatPickers";
}

export const HOME_CATEGORIES: readonly HomeCategory[] = [
  { id: "food", badge: "upTo60" },
  { id: "mart", badge: "fastest" },
  { id: "groceries" },
  { id: "pharmacies" },
  { id: "stores" },
  { id: "flowers" },
  { id: "electronics" },
  { id: "more" },
];

export const HOME_DEALS_ROW_1: readonly HomeDeal[] = [
  {
    id: "al-hamra",
    name: "Al Hamra",
    nameAr: "الحمراء",
    rating: "4.6",
    timeRange: "20 to 35",
    discount: "30%",
    image: require("../../assets/images/food-shawarma.jpg"),
  },
  {
    id: "uncle-samba",
    name: "Uncle Samba",
    nameAr: "أنكل سامبا",
    rating: "4.3",
    timeRange: "22",
    discount: "30%",
    image: require("../../assets/images/welcome-hero.jpg"),
  },
];

export const HOME_DEALS_ROW_2: readonly HomeDeal[] = [
  {
    id: "proper-pizza",
    name: "Proper Pizza",
    nameAr: "بروبر بيتزا",
    rating: "4.7",
    timeRange: "20 to 35",
    discount: "40%",
    image: require("../../assets/images/food-pizza.jpg"),
  },
  {
    id: "fresh-mart",
    name: "Fresh Bites",
    nameAr: "فريش بايتس",
    rating: "4.5",
    timeRange: "20 to 30",
    discount: "30%",
    image: require("../../assets/images/location-hero.jpg"),
  },
];

export const NEW_FINDS_ROW_1: readonly HomeDeal[] = [
  {
    id: "krispy-grill",
    name: "Krispy Grill",
    nameAr: "كريسبي جريل",
    rating: "4.6",
    timeRange: "35 to 50",
    discount: "40%",
    image: require("../../assets/images/food-shawarma.jpg"),
    badgeBg: "#D4FF2B",
    badgeTextColor: "#1E1E1E",
  },
  {
    id: "med-kitchen",
    name: "Caprese Bar",
    nameAr: "كابريزي بار",
    rating: "4.5",
    timeRange: "25 to 40",
    discount: "30%",
    image: require("../../assets/images/welcome-hero.jpg"),
    badgeBg: "#D4FF2B",
    badgeTextColor: "#1E1E1E",
  },
];

export const NEW_FINDS_ROW_2: readonly HomeDeal[] = [
  {
    id: "calicut-house",
    name: "Calicut House",
    nameAr: "كاليكوت هاوس",
    rating: "4.7",
    timeRange: "30 to 45",
    discount: "30%",
    image: require("../../assets/images/food-pizza.jpg"),
    badgeBg: "#D4FF2B",
    badgeTextColor: "#1E1E1E",
  },
  {
    id: "garden-deli",
    name: "Garden Deli",
    nameAr: "جاردن ديلي",
    rating: "4.4",
    timeRange: "25 to 35",
    discount: "30%",
    image: require("../../assets/images/location-hero.jpg"),
    badgeBg: "#D4FF2B",
    badgeTextColor: "#1E1E1E",
  },
];

export const LOVED_SUPERMARKETS: readonly SupermarketBrand[] = [
  {
    id: "talabat-mart",
    name: "talabat mart",
    shortName: "talabat\nmart",
    bgColor: "#FF5A00",
    textColor: "#FFFFFF",
    deliveryTime: "15 to 30",
    taglineKey: "home.freshnessGuaranteed",
  },
  {
    id: "choithrams",
    name: "Choithrams",
    shortName: "Choithrams",
    bgColor: "#FFFFFF",
    textColor: "#168A45",
  },
  {
    id: "carrefour",
    name: "Carrefour",
    shortName: "Carrefour",
    bgColor: "#004B9B",
    textColor: "#FFFFFF",
    deliveryTime: "30 to 45",
  },
  {
    id: "monoprix",
    name: "Monoprix",
    shortName: "MONOPRIX",
    bgColor: "#E51937",
    textColor: "#FFFFFF",
    deliveryTime: "35 to 55",
    taglineKey: "home.talabatPickers",
  },
  {
    id: "lulu",
    name: "LuLu",
    shortName: "LuLu",
    bgColor: "#FFFFFF",
    textColor: "#168A45",
    deliveryTime: "35 to 50",
  },
];
