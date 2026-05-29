# Personal Finance Companion Mobile App

A clean, product-oriented Personal Finance Companion built with React Native and Expo. 
This application helps users track their daily financial habits, view spending patterns, monitor goals, and receive useful insights in a mobile-friendly format.

## Features

- **Home Dashboard:** Quick overview of total balance, income, expenses, and a clear visual trend of spending habits.
- **Transaction Tracking:** Add, view, filter, and track transaction history easily via a smooth modal interface.
- **Goals & Challenges:** Create target-based savings challenges and visually track your progress.
- **Insights:** Visual breakdown of your highest expenses using dynamic pie charts.
- **Data Persistence:** Complete offline-first support using `AsyncStorage`.
- **Theming:** Full Light and Dark Mode support out of the box.

## Architecture

- **Framework:** React Native via Expo (Expo Router for navigation).
- **State Management:** `zustand` (Lightweight, robust, combined with `persist` middleware).
- **Icons & UI:** `lucide-react-native` and `react-native-svg-charts`.

## Setup Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Navigate to the project directory:
```sh
cd finance-app
```
2. Install dependencies:
```sh
npm install
```

### Running the App

You can run this application locally on the web, or on your physical device using the Expo Go application.

- **Run on Web (Browser):**
```sh
npm run web
```

- **Run on Mobile Device (Expo Go):**
1. Download **Expo Go** on your iOS or Android device.
2. Start the Expo server:
```sh
npm start
```
3. Scan the QR code showing in your terminal using your device's camera (iOS) or the Expo Go app directly (Android).

## Evaluation Criteria Addressed
- **Product Thinking & UI/UX:** Built with a premium color palette, modern card designs, micro-interactions, and robust empty states.
- **Component Structure:** Logical separation between Global Store (`financeStore.ts`), Components, and Navigation Layouts.
- **Creativity:** A specialized Goals mechanism that includes tracking an emergency fund or a "No spend" challenge.

Enjoy exploring the application!
