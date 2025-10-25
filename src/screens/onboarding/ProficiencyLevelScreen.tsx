import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {Screen, Button} from '@/components/common';
import {useTheme} from '@/hooks/useTheme';
import {useTranslation} from 'react-i18next';
import {useUserStore, useSettingsStore} from '@/store';
import {ProficiencyLevel} from '@/types';
import {RootStackParamList} from '@/navigation/AppNavigator';
import {haptics} from '@/utils/haptics';
import Icon from 'react-native-vector-icons/Ionicons';

type NavigationProp = StackNavigationProp<RootStackParamList, 'ProficiencyLevel'>;

interface LevelOption {
  level: ProficiencyLevel;
  title: string;
  description: string;
  icon: string;
}

const levelOptions: LevelOption[] = [
  {
    level: 'beginner',
    title: 'Complete Beginner',
    description: 'I know nothing',
    icon: 'leaf',
  },
  {
    level: 'elementary',
    title: 'Elementary',
    description: 'I know a few words',
    icon: 'flower',
  },
  {
    level: 'intermediate',
    title: 'Intermediate',
    description: 'I can have basic conversations',
    icon: 'trending-up',
  },
  {
    level: 'advanced',
    title: 'Advanced',
    description: "I'm fluent but want to improve",
    icon: 'trophy',
  },
];

const ProficiencyLevelScreen = () => {
  const theme = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const completeOnboarding = useUserStore(state => state.completeOnboarding);

  const [selectedLevel, setSelectedLevel] = useState<ProficiencyLevel | null>(null);

  const handleSelectLevel = (level: ProficiencyLevel) => {
    haptics.selection();
    setSelectedLevel(level);
  };

  const handleContinue = () => {
    if (selectedLevel) {
      // Mark onboarding as complete
      completeOnboarding();
      // Navigation will automatically redirect to Main screen
    }
  };

  return (
    <Screen scroll>
      <View style={styles.header}>
        <Text style={[styles.title, theme.typography.h2, {color: theme.colors.textPrimary}]}>
          {t('onboarding.proficiencyTitle', {language: 'Spanish'})}
        </Text>
      </View>

      <View style={styles.levelsContainer}>
        {levelOptions.map(option => {
          const isSelected = selectedLevel === option.level;
          return (
            <TouchableOpacity
              key={option.level}
              style={[
                styles.levelCard,
                {
                  backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
                  borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                },
                theme.shadows.card,
              ]}
              onPress={() => handleSelectLevel(option.level)}
              activeOpacity={0.7}>
              <View style={styles.levelContent}>
                <View
                  style={[
                    styles.iconContainer,
                    {
                      backgroundColor: isSelected
                        ? 'rgba(255, 255, 255, 0.2)'
                        : theme.colors.surface,
                    },
                  ]}>
                  <Icon
                    name={option.icon}
                    size={32}
                    color={isSelected ? '#FFFFFF' : theme.colors.primary}
                  />
                </View>
                <View style={styles.textContent}>
                  <Text
                    style={[
                      styles.levelTitle,
                      theme.typography.h4,
                      {color: isSelected ? '#FFFFFF' : theme.colors.textPrimary},
                    ]}>
                    {option.title}
                  </Text>
                  <Text
                    style={[
                      styles.levelDescription,
                      theme.typography.bodySmall,
                      {color: isSelected ? '#FFFFFF' : theme.colors.textSecondary},
                    ]}>
                    {option.description}
                  </Text>
                </View>
                {isSelected && (
                  <Icon name="checkmark-circle" size={24} color="#FFFFFF" style={styles.checkmark} />
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <Button
        title={t('common.done')}
        onPress={handleContinue}
        disabled={!selectedLevel}
        fullWidth
        style={styles.button}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 32,
  },
  title: {
    marginBottom: 8,
  },
  levelsContainer: {
    marginBottom: 24,
  },
  levelCard: {
    borderRadius: 16,
    borderWidth: 2,
    padding: 16,
    marginBottom: 16,
  },
  levelContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContent: {
    flex: 1,
  },
  levelTitle: {
    marginBottom: 4,
  },
  levelDescription: {},
  checkmark: {
    marginLeft: 8,
  },
  button: {
    marginTop: 24,
  },
});

export default ProficiencyLevelScreen;
