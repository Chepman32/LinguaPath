import React from 'react';
import {View, ScrollView, StyleSheet, ViewStyle} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTheme} from '@/hooks/useTheme';

interface ScreenProps {
  children: React.ReactNode;
  scroll?: boolean;
  style?: ViewStyle;
  contentContainerStyle?: ViewStyle;
}

const Screen: React.FC<ScreenProps> = ({
  children,
  scroll = false,
  style,
  contentContainerStyle,
}) => {
  const theme = useTheme();

  const containerStyle: ViewStyle = {
    flex: 1,
    backgroundColor: theme.colors.background,
  };

  if (scroll) {
    return (
      <SafeAreaView style={[containerStyle, style]} edges={['top', 'bottom']}>
        <ScrollView
          contentContainerStyle={[{padding: theme.spacing.screenPadding}, contentContainerStyle]}
          showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[containerStyle, style]} edges={['top', 'bottom']}>
      <View style={[{flex: 1, padding: theme.spacing.screenPadding}, contentContainerStyle]}>
        {children}
      </View>
    </SafeAreaView>
  );
};

export default Screen;
