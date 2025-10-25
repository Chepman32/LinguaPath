import React, {useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import {useTheme} from '@/hooks/useTheme';
import {useTranslation} from 'react-i18next';

const SplashScreen = () => {
  const theme = useTheme();
  const {t} = useTranslation();

  const logoScale = useSharedValue(0);
  const logoOpacity = useSharedValue(0);
  const taglineOpacity = useSharedValue(0);

  useEffect(() => {
    // Logo animation
    logoScale.value = withSequence(
      withTiming(1.2, {duration: 600, easing: Easing.out(Easing.back(1.5))}),
      withTiming(1, {duration: 200}),
    );

    logoOpacity.value = withTiming(1, {duration: 600});

    // Tagline animation
    taglineOpacity.value = withDelay(800, withTiming(1, {duration: 800}));
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: logoScale.value}],
    opacity: logoOpacity.value,
  }));

  const taglineAnimatedStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
  }));

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
        <View style={[styles.logo, {borderColor: theme.colors.primary}]}>
          <Text style={[styles.logoText, {color: theme.colors.primary}]}>LP</Text>
        </View>
        <Text style={[styles.appName, theme.typography.h1, {color: theme.colors.textPrimary}]}>
          LinguaPath
        </Text>
      </Animated.View>

      <Animated.Text
        style={[
          styles.tagline,
          theme.typography.bodyLarge,
          {color: theme.colors.textSecondary},
          taglineAnimatedStyle,
        ]}>
        {t('splash.tagline')}
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 48,
    fontWeight: '700',
  },
  appName: {
    marginTop: 8,
  },
  tagline: {
    position: 'absolute',
    bottom: 60,
    textAlign: 'center',
  },
});

export default SplashScreen;
