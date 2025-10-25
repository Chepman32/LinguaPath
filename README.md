# LinguaPath - Offline Language Learning App

## Overview

LinguaPath is a production-ready, gesture-driven language learning application that provides immersive vocabulary building, pronunciation practice, and interactive lessons without requiring an internet connection.

## Features

- 100% Offline Functionality
- Gesture-driven interactions
- Gamified learning with XP, streaks, and achievements
- Spaced repetition algorithm (SM-2)
- Multiple question types
- Pronunciation practice with feedback
- Beautiful animations with Reanimated and Skia
- Dark mode support
- Multi-language support

## Technology Stack

- React Native 0.73+
- React Native Reanimated 3.x
- React Native Skia
- Zustand (State Management)
- SQLite (Database)
- React Navigation 6.x

## Installation

```bash
# Install dependencies
npm install

# iOS
cd ios && pod install && cd ..
npm run ios

# Android
npm run android
```

## Project Structure

```
/src
  /components       - Reusable UI components
  /screens         - App screens
  /database        - SQLite schemas and queries
  /algorithms      - Spaced repetition, difficulty adjustment
  /store           - Zustand stores
  /theme           - Design system (colors, typography)
  /navigation      - Navigation configuration
  /utils           - Helper functions
  /audio           - Audio/pronunciation system
  /localization    - i18n translations
```

## Development

```bash
# Start Metro bundler
npm start

# Run tests
npm test

# Lint
npm run lint

# Type check
npm run type-check
```

## License

Proprietary - All rights reserved
