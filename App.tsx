/**
 * Category Listing App
 * Grocery app with category navigation
 *
 * @format
 */

import { useState } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HomeScreen, CategoryListingScreen } from './src/screens';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  // Simple state-based navigation between screens
  // Could be replaced with React Navigation for more complex apps
  const [currentScreen, setCurrentScreen] = useState<'home' | 'categories'>(
    'home',
  );

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {currentScreen === 'home' ? (
        <HomeScreen
          onNavigateToCategories={() => setCurrentScreen('categories')}
        />
      ) : (
        <CategoryListingScreen onBack={() => setCurrentScreen('home')} />
      )}
    </SafeAreaProvider>
  );
}

export default App;
