import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {Screen, Card} from '@/components/common';
import {ProgressRing} from '@/components/animated';
import {useTheme} from '@/hooks/useTheme';
import {useTranslation} from 'react-i18next';
import {useUserStore} from '@/store';
import Icon from 'react-native-vector-icons/Ionicons';

const ProgressScreen = () => {
  const theme = useTheme();
  const {t} = useTranslation();
  const stats = useUserStore(state => state.stats);

  const statCards = [
    {
      icon: 'book',
      value: stats.wordsLearned,
      label: t('progress.stats.wordsLearned'),
      color: theme.colors.primary,
    },
    {
      icon: 'checkmark-done',
      value: stats.lessonsCompleted,
      label: t('progress.stats.lessonsCompleted'),
      color: theme.colors.success,
    },
    {
      icon: 'star',
      value: stats.totalXP,
      label: t('progress.stats.xpEarned'),
      color: theme.colors.accent,
    },
    {
      icon: 'time',
      value: stats.totalMinutes,
      label: t('progress.stats.timeSpent'),
      color: theme.colors.secondary,
    },
  ];

  return (
    <Screen scroll>
      <Text style={[theme.typography.h2, {color: theme.colors.textPrimary}, styles.title]}>
        {t('progress.title')}
      </Text>

      {/* Level Card */}
      <Card style={styles.levelCard}>
        <View style={styles.levelContent}>
          <ProgressRing progress={(stats.totalXP / (stats.totalXP + stats.xpToNextLevel)) * 100} size={120}>
            <View style={styles.levelInfo}>
              <Text style={[theme.typography.h3, {color: theme.colors.textPrimary}]}>
                {stats.currentLevel.split(' ')[0]}
              </Text>
            </View>
          </ProgressRing>
          <View style={styles.levelDetails}>
            <Text style={[theme.typography.h3, {color: theme.colors.textPrimary}]}>
              {stats.currentLevel}
            </Text>
            <Text style={[theme.typography.bodyMedium, {color: theme.colors.textSecondary}]}>
              {stats.xpToNextLevel} XP to next level
            </Text>
            <View style={styles.xpBar}>
              <View
                style={[
                  styles.xpProgress,
                  {
                    backgroundColor: theme.colors.primary,
                    width: `${(stats.totalXP / (stats.totalXP + stats.xpToNextLevel)) * 100}%`,
                  },
                ]}
              />
            </View>
          </View>
        </View>
      </Card>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        {statCards.map((stat, index) => (
          <Card key={index} style={styles.statCard}>
            <View style={[styles.iconContainer, {backgroundColor: stat.color + '20'}]}>
              <Icon name={stat.icon} size={24} color={stat.color} />
            </View>
            <Text style={[theme.typography.h2, {color: theme.colors.textPrimary}, styles.statValue]}>
              {stat.value}
            </Text>
            <Text style={[theme.typography.caption, {color: theme.colors.textSecondary}]}>
              {stat.label}
            </Text>
          </Card>
        ))}
      </View>

      {/* Streak Card */}
      <Card style={styles.streakCard}>
        <View style={styles.streakHeader}>
          <Text style={[theme.typography.h3, {color: theme.colors.textPrimary}]}>
            Current Streak
          </Text>
          <Text style={styles.fire}>🔥</Text>
        </View>
        <Text style={[theme.typography.h1, {color: theme.colors.primary}, styles.streakValue]}>
          {stats.currentStreak} days
        </Text>
        <Text style={[theme.typography.bodySmall, {color: theme.colors.textSecondary}]}>
          Longest streak: {stats.longestStreak} days
        </Text>
      </Card>

      {/* Accuracy Card */}
      <Card style={styles.accuracyCard}>
        <Text style={[theme.typography.h3, {color: theme.colors.textPrimary}, styles.cardTitle]}>
          Overall Accuracy
        </Text>
        <View style={styles.accuracyContent}>
          <ProgressRing progress={stats.accuracyRate} size={100}>
            <View style={styles.accuracyInfo}>
              <Text style={[theme.typography.h3, {color: theme.colors.textPrimary}]}>
                {stats.accuracyRate}%
              </Text>
            </View>
          </ProgressRing>
          <View style={styles.accuracyDetails}>
            <Text style={[theme.typography.bodyMedium, {color: theme.colors.textSecondary}]}>
              You're doing great! Keep up the excellent work.
            </Text>
          </View>
        </View>
      </Card>
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: {
    marginBottom: 24,
  },
  levelCard: {
    marginBottom: 24,
  },
  levelContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  levelInfo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelDetails: {
    flex: 1,
    marginLeft: 16,
  },
  xpBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginTop: 12,
    overflow: 'hidden',
  },
  xpProgress: {
    height: '100%',
    borderRadius: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 16,
    padding: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    marginBottom: 4,
  },
  streakCard: {
    marginBottom: 24,
  },
  streakHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  fire: {
    fontSize: 32,
  },
  streakValue: {
    marginBottom: 8,
  },
  accuracyCard: {
    marginBottom: 24,
  },
  cardTitle: {
    marginBottom: 16,
  },
  accuracyContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accuracyInfo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  accuracyDetails: {
    flex: 1,
    marginLeft: 16,
  },
});

export default ProgressScreen;
