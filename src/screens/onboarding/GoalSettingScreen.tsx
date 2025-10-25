import React, {useState} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import Slider from '@react-native-community/slider';
import {Screen, Button} from '@/components/common';
import {useTheme} from '@/hooks/useTheme';
import {useTranslation} from 'react-i18next';
import {GoalType} from '@/types';
import {RootStackParamList} from '@/navigation/AppNavigator';
import {haptics} from '@/utils/haptics';
import Icon from 'react-native-vector-icons/Ionicons';

type NavigationProp = StackNavigationProp<RootStackParamList, 'GoalSetting'>;

interface GoalOption {
  type: GoalType;
  icon: string;
  label: string;
}

const goalOptions: GoalOption[] = [
  {type: 'travel', icon: 'airplane', label: 'Travel'},
  {type: 'career', icon: 'briefcase', label: 'Career'},
  {type: 'education', icon: 'school', label: 'Education'},
  {type: 'family', icon: 'people', label: 'Family & Friends'},
  {type: 'interest', icon: 'heart', label: 'Personal Interest'},
  {type: 'other', icon: 'ellipsis-horizontal', label: 'Other'},
];

const GoalSettingScreen = () => {
  const theme = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation<NavigationProp>();

  const [selectedGoals, setSelectedGoals] = useState<GoalType[]>([]);
  const [dailyMinutes, setDailyMinutes] = useState(15);

  const handleSelectGoal = (type: GoalType) => {
    haptics.selection();
    if (selectedGoals.includes(type)) {
      setSelectedGoals(selectedGoals.filter(g => g !== type));
    } else {
      setSelectedGoals([...selectedGoals, type]);
    }
  };

  const handleContinue = () => {
    // Save to user store if needed
    navigation.navigate('ProficiencyLevel');
  };

  const getTimeLabel = () => {
    if (dailyMinutes < 10) return t('onboarding.timeLabels.casual');
    if (dailyMinutes < 25) return t('onboarding.timeLabels.regular');
    return t('onboarding.timeLabels.serious');
  };

  return (
    <Screen scroll>
      <View style={styles.header}>
        <Text style={[styles.step, theme.typography.caption, {color: theme.colors.textSecondary}]}>
          Step 3 of 3
        </Text>
        <Text style={[styles.title, theme.typography.h2, {color: theme.colors.textPrimary}]}>
          {t('onboarding.goalTitle')}
        </Text>
      </View>

      <View style={styles.goalsGrid}>
        {goalOptions.map(goal => {
          const isSelected = selectedGoals.includes(goal.type);
          return (
            <TouchableOpacity
              key={goal.type}
              style={[
                styles.goalCard,
                {
                  backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
                  borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                },
                theme.shadows.card,
              ]}
              onPress={() => handleSelectGoal(goal.type)}
              activeOpacity={0.7}>
              <Icon
                name={goal.icon}
                size={32}
                color={isSelected ? '#FFFFFF' : theme.colors.primary}
              />
              <Text
                style={[
                  styles.goalLabel,
                  theme.typography.bodyMedium,
                  {color: isSelected ? '#FFFFFF' : theme.colors.textPrimary},
                ]}>
                {goal.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.timeSection}>
        <Text style={[styles.sectionTitle, theme.typography.h4, {color: theme.colors.textPrimary}]}>
          {t('onboarding.dailyTime')}
        </Text>
        <View style={styles.timeDisplay}>
          <Text style={[styles.minutesText, theme.typography.h1, {color: theme.colors.primary}]}>
            {dailyMinutes}
          </Text>
          <Text
            style={[
              styles.minutesLabel,
              theme.typography.bodyMedium,
              {color: theme.colors.textSecondary},
            ]}>
            minutes / day
          </Text>
          <Text
            style={[
              styles.timeLabel,
              theme.typography.bodySmall,
              {color: theme.colors.textSecondary},
            ]}>
            {getTimeLabel()}
          </Text>
        </View>
        <Slider
          style={styles.slider}
          minimumValue={5}
          maximumValue={60}
          step={5}
          value={dailyMinutes}
          onValueChange={setDailyMinutes}
          minimumTrackTintColor={theme.colors.primary}
          maximumTrackTintColor={theme.colors.border}
          thumbTintColor={theme.colors.primary}
        />
      </View>

      <Button
        title={t('common.continue')}
        onPress={handleContinue}
        disabled={selectedGoals.length === 0}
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
  step: {
    marginBottom: 8,
  },
  title: {
    marginBottom: 8,
  },
  goalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  goalCard: {
    width: '48%',
    aspectRatio: 1.5,
    borderRadius: 16,
    borderWidth: 2,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  goalLabel: {
    marginTop: 8,
    textAlign: 'center',
  },
  timeSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  timeDisplay: {
    alignItems: 'center',
    marginBottom: 16,
  },
  minutesText: {
    marginBottom: 4,
  },
  minutesLabel: {
    marginBottom: 4,
  },
  timeLabel: {},
  slider: {
    width: '100%',
    height: 40,
  },
  button: {
    marginTop: 24,
  },
});

export default GoalSettingScreen;
