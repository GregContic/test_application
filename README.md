# TripSummaryApp

A React Native application built with Expo that displays trip summary information.

## Prerequisites

Before running this app, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

### Platform-Specific Requirements

- **iOS**: macOS with Xcode installed, or use [Expo Go](https://expo.dev/go) app
- **Android**: Android Studio, or use [Expo Go](https://expo.dev/go) app
- **Web**: Any modern web browser

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd TripSummaryApp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

## Running the App

### Start the Development Server

```bash
npm start
```
or
```bash
npx expo start
```

This will open the Expo Developer Tools in your browser and display a QR code in the terminal.

### Run on Different Platforms

#### iOS (macOS only)
```bash
npm run ios
```

#### Android
```bash
npm run android
```

#### Web
```bash
npm run web
```

### Using Expo Go (Easiest Option)

1. Install the **Expo Go** app on your iOS or Android device:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Start the development server:
   ```bash
   npm start
   ```

3. Scan the QR code displayed in the terminal or browser using:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## Project Structure

```
TripSummaryApp/
├── src/
│   └── screens/
│       └── TripSummaryScreen.tsx    # Main trip summary screen
├── assets/                           # Images and static assets
├── App.tsx                           # Root component
├── index.ts                          # Entry point
├── app.json                          # Expo configuration
├── package.json                      # Dependencies and scripts
└── tsconfig.json                     # TypeScript configuration
```

## Technologies Used

- **React Native**: v0.81.5
- **React**: v19.1.0
- **Expo**: ~54.0.27
- **TypeScript**: ~5.9.2
- **React Native Web**: For web platform support

## Troubleshooting

### Common Issues

1. **Metro bundler cache issues:**
   ```bash
   npx expo start -c
   ```

2. **Node modules issues:**
   ```bash
   rm -rf node_modules
   npm install
   ```

3. **Port already in use:**
   The default port is 8081. If it's in use, Expo will prompt you to use a different port.

### Windows-Specific

If you encounter issues on Windows, try running your terminal as Administrator or check that your Node.js installation is in your system PATH.

## Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## License

This project is private and not licensed for distribution.
