import React from 'react';
import {createStackNavigator, CardStyleInterpolators} from '@react-navigation/stack';
import {useUserStore} from '@/store';

// Screens
import SplashScreen from '@/screens/splash/SplashScreen';
import LanguageSelectionScreen from '@/screens/language-selection/LanguageSelectionScreen';
import TargetLanguageScreen from '@/screens/language-selection/TargetLanguageScreen';
import GoalSettingScreen from '@/screens/onboarding/GoalSettingScreen';
import ProficiencyLevelScreen from '@/screens/onboarding/ProficiencyLevelScreen';
import MainTabNavigator from './MainTabNavigator';

export type RootStackParamList = {
  Splash: undefined;
  LanguageSelection: undefined;
  TargetLanguage: {nativeLanguage: string};
  GoalSetting: undefined;
  ProficiencyLevel: undefined;
  Main: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const onboardingCompleted = useUserStore(state => state.onboardingCompleted);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    // Simulate splash screen delay
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Splash" component={SplashScreen} />
      </Stack.Navigator>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
      }}>
      {!onboardingCompleted ? (
        <>
          <Stack.Screen name="LanguageSelection" component={LanguageSelectionScreen} />
          <Stack.Screen name="TargetLanguage" component={TargetLanguageScreen} />
          <Stack.Screen name="GoalSetting" component={GoalSettingScreen} />
          <Stack.Screen name="ProficiencyLevel" component={ProficiencyLevelScreen} />
        </>
      ) : (
        <Stack.Screen name="Main" component={MainTabNavigator} />
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;
