# Talabat Mobile App

A cross-platform food and grocery ordering app built with Expo and React Native. This project demonstrates a polished talabat-style experience with onboarding, store browsing, product configuration, cart and checkout flows, order tracking, account settings, and support for English and Arabic.

## Features

- Country selection and location onboarding
- Phone, email, Google, Apple, and Facebook sign-in screens
- English and Arabic localization with RTL support
- Light and dark themes
- Home screen with categories, promotions, stores, and product deals
- Store search and store-specific menus
- Product options and add-ons
- Cart management and checkout
- Talabat Pay, payment methods, and transaction UI
- Order history, filters, and order tracking
- Account, settings, and saved-address screens
- Persistent app state using AsyncStorage

## Screenshots

| | | |
| --- | --- | --- |
| <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.06.00%E2%80%AFAM.png" width="180" alt="Home" /><br />Home | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.06.05%E2%80%AFAM.png" width="180" alt="Free delivery offer" /><br />Free Delivery Offer | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.06.17%E2%80%AFAM.png" width="180" alt="Grocery store listings" /><br />Grocery Stores |
| <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.06.33%E2%80%AFAM.png" width="180" alt="Store details" /><br />Store Details | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.06.56%E2%80%AFAM.png" width="180" alt="Product customization" /><br />Product Customization | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.07.08%E2%80%AFAM.png" width="180" alt="Menu search" /><br />Menu Search |
| <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.07.27%E2%80%AFAM.png" width="180" alt="Shopping cart" /><br />Cart | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.07.34%E2%80%AFAM.png" width="180" alt="Checkout and payment" /><br />Checkout | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.07.43%E2%80%AFAM.png" width="180" alt="Order history" /><br />Orders |
| <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.07.49%E2%80%AFAM.png" width="180" alt="Order tracking" /><br />Order Tracking | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.07.54%E2%80%AFAM.png" width="180" alt="Talabat Pay wallet" /><br />Talabat Pay | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.07.59%E2%80%AFAM.png" width="180" alt="Account profile" /><br />Account |
| <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.08.04%E2%80%AFAM.png" width="180" alt="Settings" /><br />Settings | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.08.39%E2%80%AFAM.png" width="180" alt="Arabic home screen" /><br />Arabic Home | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.10.06%E2%80%AFAM.png" width="180" alt="Welcome and sign-in" /><br />Welcome &amp; Sign In |
| <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.10.11%E2%80%AFAM.png" width="180" alt="Verification method" /><br />Verification Method | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.10.29%E2%80%AFAM.png" width="180" alt="Phone number sign-in" /><br />Phone Number Sign In | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.10.35%E2%80%AFAM.png" width="180" alt="OTP verification" /><br />OTP Verification |
| <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.10.54%E2%80%AFAM.png" width="180" alt="Create account" /><br />Create Account | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.11.13%E2%80%AFAM.png" width="180" alt="Choose delivery location" /><br />Choose Delivery Location | <img src="assets/screens/Screenshot%20iPhone%2018%20Pro%20Max%2026-12-2026%20at%209.11.57%E2%80%AFAM.png" width="180" alt="Confirm delivery address" /><br />Confirm Delivery Address |

## Tech Stack

- Expo SDK 58
- React 19
- React Native 0.88
- Expo Router with typed routes
- TypeScript
- Uniwind and Tailwind CSS
- HeroUI Native
- React Native Reanimated and Gesture Handler
- AsyncStorage

## Project Structure

```text
src/
  app/          Expo Router screens and layouts
  components/   Reusable UI and feature components
  constants/    App, store, home, and country data
  hooks/        Theme, auth, cart, country, and language hooks
  i18n/         English and Arabic translations
  providers/    Application context providers
  theme/        Theme colors and typography
  types/        Shared TypeScript types
  utils/        Shared utility functions
assets/
  font/         TT Commons Pro fonts
  images/       App, store, product, and onboarding images
  screens/      iPhone app screenshots
```

## Prerequisites

- Node.js 20 or newer
- Bun
- Expo Go or a compatible iOS or Android development environment

## Getting Started

Install dependencies:

```bash
bun install
```

Start the development server:

```bash
bun run start
```

Run on a specific platform:

```bash
bun run ios
bun run android
bun run web
```

For a full Expo development workflow, install the Expo CLI dependencies and use the platform commands documented by the Expo SDK used in this project.

## Available Scripts

| Script | Description |
| --- | --- |
| `bun run start` | Start the Expo development server |
| `bun run ios` | Start the app in iOS Simulator |
| `bun run android` | Start the app in Android Emulator |
| `bun run web` | Start the web build |
| `bun run lint` | Run Expo lint checks |

## Development

Main routes are located in `src/app`. The app uses file-based routing, with route layouts defined by `_layout.tsx` files.

- `(tabs)/` contains the primary Home, Orders, Pay, and Account tabs.
- `onboarding/` contains country, authentication, account, and location setup screens.
- `store/` contains store details, search, and product screens.
- `cart.tsx` and `checkout.tsx` contain the order flow.
- `settings.tsx` contains app preferences.

The app currently uses local demo data and client-side providers. Authentication, payment processing, store inventory, location services, and order submission are represented by the UI and should be connected to production APIs and SDKs before release.

## Linting

Run the project lint check with:

```bash
bun run lint
```
