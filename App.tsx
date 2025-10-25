import React, {useEffect} from 'react';
import {StatusBar} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import {useThemeStore} from '@/store/themeStore';
import AppNavigator from '@/navigation/AppNavigator';
import {initDatabase} from '@/database/init';
import './src/localization/i18n';

const App = () => {
  const theme = useThemeStore(state => state.theme);

  useEffect(() => {
    // Initialize database on app launch
    initDatabase().catch(console.error);
  }, []);

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <StatusBar
          barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
          backgroundColor={theme === 'dark' ? '#1A1A1A' : '#FFFFFF'}
        />
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
