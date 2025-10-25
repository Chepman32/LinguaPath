import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import {useTheme} from '@/hooks/useTheme';
import {haptics} from '@/utils/haptics';

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  onPress,
  title,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
  fullWidth = false,
}) => {
  const theme = useTheme();

  const handlePress = () => {
    if (!disabled && !loading) {
      haptics.medium();
      onPress();
    }
  };

  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: theme.spacing.radiusMedium,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    };

    // Size
    if (size === 'small') {
      baseStyle.paddingVertical = theme.spacing.sm;
      baseStyle.paddingHorizontal = theme.spacing.base;
    } else if (size === 'large') {
      baseStyle.paddingVertical = theme.spacing.lg;
      baseStyle.paddingHorizontal = theme.spacing.xl;
    } else {
      baseStyle.paddingVertical = theme.spacing.md;
      baseStyle.paddingHorizontal = theme.spacing.lg;
    }

    // Variant
    if (variant === 'primary') {
      baseStyle.backgroundColor = theme.colors.primary;
    } else if (variant === 'secondary') {
      baseStyle.backgroundColor = theme.colors.secondary;
    } else if (variant === 'outline') {
      baseStyle.backgroundColor = 'transparent';
      baseStyle.borderWidth = 2;
      baseStyle.borderColor = theme.colors.primary;
    } else if (variant === 'ghost') {
      baseStyle.backgroundColor = 'transparent';
    }

    // Disabled
    if (disabled || loading) {
      baseStyle.opacity = 0.5;
    }

    // Full width
    if (fullWidth) {
      baseStyle.width = '100%';
    }

    return baseStyle;
  };

  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      ...theme.typography.button,
    };

    // Size
    if (size === 'small') {
      baseStyle.fontSize = 14;
    } else if (size === 'large') {
      baseStyle.fontSize = 18;
    }

    // Variant color
    if (variant === 'primary' || variant === 'secondary') {
      baseStyle.color = '#FFFFFF';
    } else {
      baseStyle.color = theme.colors.primary;
    }

    return baseStyle;
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || loading}
      style={[getButtonStyle(), style]}
      activeOpacity={0.7}>
      {loading ? (
        <ActivityIndicator color={variant === 'outline' ? theme.colors.primary : '#FFFFFF'} />
      ) : (
        <Text style={[getTextStyle(), textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;
