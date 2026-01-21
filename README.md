# Grocery Category Listing App

A React Native mobile application for browsing grocery products with multi-tier category navigation.

## Features

- 🏠 Welcome home screen
- 🗂️ Three-tier category navigation (Super Categories → Categories → Subcategories)
- 📱 Horizontal scrollable tabs and pills
- 🔍 Product filtering by subcategories
- 🎨 Modern, clean UI design
- 📦 Product cards with pricing and quick add functionality

## Screenshots

### Home Screen
The app opens with a welcoming home screen featuring a central navigation button to browse categories.

### Category Browsing
- **Super Category Modal**: Grid view of all main categories (Fruits & Vegetables, Dairy & Eggs, etc.)
- **Category Tabs**: Horizontal scrollable tabs for sub-categories
- **Subcategory Pills**: Filter products by specific subcategories
- **Product Grid**: Two-column responsive grid displaying products

## Tech Stack

- **React Native** 0.83.1
- **TypeScript** for type safety
- **Zustand** for state management
- **React Hooks** (custom hooks for data management)

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── SuperCategoryHeader/
│   ├── SuperCategoryModal/
│   ├── CategoryTabs/
│   ├── SubCategoryPills/
│   ├── ProductCard/
│   └── ProductGrid/
├── screens/         # Screen components
│   ├── HomeScreen/
│   └── CategoryListingScreen/
├── hooks/           # Custom hooks
├── store/           # Zustand store
├── types/           # TypeScript type definitions
└── assets/          # JSON data files
```

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd CategoryListingApp
```

2. Install dependencies:
```bash
npm install
```

3. Install iOS dependencies (macOS only):
```bash
cd ios && pod install && cd ..
```

## Running the App

### Android
```bash
npm run android
```

### iOS
```bash
npm run ios
```

### Start Metro Bundler
```bash
npm start
```

## Architecture Decisions

### State Management
Using Zustand for its simplicity and minimal boilerplate compared to Redux. Perfect for this app's scope.

### Data Structure
The app handles complex nested JSON data with proper type definitions:
- Super categories contain multiple categories
- Categories contain subcategories
- Products are filtered by subcategory selection

### Component Organization
Each component lives in its own folder with:
- Component file (`ComponentName.tsx`)
- Styles file (`ComponentName-styles.ts`)
- Index file for clean exports

### Custom Hooks
- `useCategories`: Parses and manages super categories and categories
- `useSubCategories`: Manages subcategory data
- `useProducts`: Handles product filtering logic

## Key Features Implementation

### Dynamic Filtering
Products filter by matching subcategory display names (not IDs) due to data structure inconsistencies in the source JSON.

### Navigation
Simple state-based navigation between Home and Category screens using React useState.

### Horizontal Scrolling
Implemented native horizontal scrolling for tabs and pills for better UX on mobile devices.

## Development Notes

- TypeScript strict mode enabled
- ESLint and Prettier configured
- Safe area handling using `react-native-safe-area-context`

## Future Enhancements

- Add to cart functionality
- Product detail screens
- Search implementation
- Persistent state with AsyncStorage
- Animations and transitions

## License

MIT

---

**Note**: This is a demo application built to showcase React Native development skills.
