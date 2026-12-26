import type { ImageProps } from "expo-image";

export interface StoreProduct {
  id: string;
  nameKey:
    | "store.lemonCake"
    | "store.chocoCombo"
    | "store.icedLatte"
    | "store.classicShawarma";
  price: number;
  originalPrice: number;
  image: ImageProps["source"];
  category: "picks" | "combo" | "hot";
}

export interface StoreSearchItem {
  id: string;
  nameKey:
    | "store.cafeLatte"
    | "store.matchaLatte"
    | "store.spanishLatte"
    | "store.icedLatte"
    | "store.icedMatchaLatte"
    | "store.lemonCake"
    | "store.chocoCombo"
    | "store.classicShawarma";
  descKey:
    | "store.cafeLatteDesc"
    | "store.matchaLatteDesc"
    | "store.spanishLatteDesc"
    | "store.icedLatteDesc"
    | "store.icedMatchaLatteDesc"
    | "store.lemonCakeDesc"
    | "store.chocoComboDesc"
    | "store.classicShawarmaDesc";
  price: number;
  image: ImageProps["source"];
}

export const STORE_PRODUCTS: readonly StoreProduct[] = [
  {
    id: "lemon-cake",
    nameKey: "store.lemonCake",
    price: 10.5,
    originalPrice: 15,
    image: require("../../assets/images/product-lemon-cake.jpg"),
    category: "picks",
  },
  {
    id: "choco-combo",
    nameKey: "store.chocoCombo",
    price: 20.3,
    originalPrice: 29,
    image: require("../../assets/images/product-choco-combo.jpg"),
    category: "picks",
  },
  {
    id: "iced-latte",
    nameKey: "store.icedLatte",
    price: 18,
    originalPrice: 24,
    image: require("../../assets/images/product-iced-latte.jpg"),
    category: "hot",
  },
  {
    id: "classic-shawarma",
    nameKey: "store.classicShawarma",
    price: 22,
    originalPrice: 30,
    image: require("../../assets/images/food-shawarma.jpg"),
    category: "combo",
  },
];

export const STORE_SEARCH_ITEMS: readonly StoreSearchItem[] = [
  {
    id: "cafe-latte",
    nameKey: "store.cafeLatte",
    descKey: "store.cafeLatteDesc",
    price: 16,
    image: require("../../assets/images/product-choco-combo.jpg"),
  },
  {
    id: "matcha-latte",
    nameKey: "store.matchaLatte",
    descKey: "store.matchaLatteDesc",
    price: 18,
    image: require("../../assets/images/product-matcha-latte.jpg"),
  },
  {
    id: "spanish-latte",
    nameKey: "store.spanishLatte",
    descKey: "store.spanishLatteDesc",
    price: 21,
    image: require("../../assets/images/product-choco-combo.jpg"),
  },
  {
    id: "iced-latte",
    nameKey: "store.icedLatte",
    descKey: "store.icedLatteDesc",
    price: 16,
    image: require("../../assets/images/product-iced-latte.jpg"),
  },
  {
    id: "iced-matcha-latte",
    nameKey: "store.icedMatchaLatte",
    descKey: "store.icedMatchaLatteDesc",
    price: 19,
    image: require("../../assets/images/product-matcha-latte.jpg"),
  },
  {
    id: "lemon-cake",
    nameKey: "store.lemonCake",
    descKey: "store.lemonCakeDesc",
    price: 10.5,
    image: require("../../assets/images/product-lemon-cake.jpg"),
  },
  {
    id: "choco-combo",
    nameKey: "store.chocoCombo",
    descKey: "store.chocoComboDesc",
    price: 20.3,
    image: require("../../assets/images/product-choco-combo.jpg"),
  },
  {
    id: "classic-shawarma",
    nameKey: "store.classicShawarma",
    descKey: "store.classicShawarmaDesc",
    price: 22,
    image: require("../../assets/images/food-shawarma.jpg"),
  },
];
