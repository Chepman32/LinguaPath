import React from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import {useTheme} from '@/hooks/useTheme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: number;
  noPadding?: boolean;
}

const Card: React.FC<CardProps> = ({children, style, padding, noPadding = false}) => {
  const theme = useTheme();

  return (
    <View
      style={[
        {
          backgroundColor: theme.colors.card,
          borderRadius: theme.spacing.cardRadius,
          padding: noPadding ? 0 : padding || theme.spacing.cardPadding,
          ...theme.shadows.card,
        },
        style,
      ]}>
      {children}
    </View>
  );
};

export default Card;
