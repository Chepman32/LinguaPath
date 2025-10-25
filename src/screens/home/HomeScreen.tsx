import React, {useEffect, useState} from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';
import {Screen, Card, Button} from '@/components/common';
import {ProgressRing} from '@/components/animated';
import {useTheme} from '@/hooks/useTheme';
import {useTranslation} from 'react-i18next';
import {useUserStore, useLessonStore} from '@/store';
import {getLessonsByLanguage} from '@/database/queries/lessonQueries';
import {Lesson} from '@/types';
import Icon from 'react-native-vector-icons/Ionicons';

const HomeScreen = () => {
  const theme = useTheme();
  const {t} = useTranslation();

  const stats = useUserStore(state => state.stats);
  const profile = useUserStore(state => state.profile);
  const setLessons = useLessonStore(state => state.setLessons);

  const [recommendedLessons, setRecommendedLessons] = useState<Lesson[]>([]);
  const [dailyProgress, setDailyProgress] = useState(0);

  useEffect(() => {
    loadLessons();
  }, [profile]);

  const loadLessons = async () => {
    if (profile && profile.targetLanguages.length > 0) {
      try {
        const lessons = await getLessonsByLanguage(profile.targetLanguages[0]);
        setLessons(lessons);
        setRecommendedLessons(lessons.slice(0, 3));
      } catch (error) {
        console.error('Error loading lessons:', error);
      }
    }
  };

  return (
    <Screen scroll>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[theme.typography.h2, {color: theme.colors.textPrimary}]}>
            {t('home.title')}
          </Text>
          <Text style={[theme.typography.bodyMedium, {color: theme.colors.textSecondary}]}>
            {t('home.streak', {count: stats.currentStreak})} 🔥
          </Text>
        </View>
        <TouchableOpacity>
          <Icon name="person-circle" size={48} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Daily Goal Card */}
      <Card style={styles.dailyGoalCard}>
        <View style={styles.dailyGoalContent}>
          <ProgressRing progress={dailyProgress} size={100}>
            <View style={styles.progressContent}>
              <Text style={[theme.typography.h3, {color: theme.colors.textPrimary}]}>
                {dailyProgress}%
              </Text>
            </View>
          </ProgressRing>
          <View style={styles.goalInfo}>
            <Text style={[theme.typography.h4, {color: theme.colors.textPrimary}]}>
              {t('home.dailyGoal')}
            </Text>
            <Text style={[theme.typography.bodyMedium, {color: theme.colors.textSecondary}]}>
              Practice 15 minutes today
            </Text>
            <Button
              title={dailyProgress === 0 ? t('home.startPractice') : t('home.continueLesson')}
              onPress={() => {}}
              size="small"
              style={styles.continueButton}
            />
          </View>
        </View>
      </Card>

      {/* Quick Stats */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.statsContainer}
        contentContainerStyle={styles.statsContent}>
        <Card style={styles.statCard}>
          <Icon name="book" size={24} color={theme.colors.primary} />
          <Text style={[theme.typography.h3, {color: theme.colors.textPrimary}, styles.statValue]}>
            {stats.wordsLearned}
          </Text>
          <Text style={[theme.typography.caption, {color: theme.colors.textSecondary}]}>
            {t('progress.stats.wordsLearned')}
          </Text>
        </Card>

        <Card style={styles.statCard}>
          <Icon name="checkmark-done" size={24} color={theme.colors.success} />
          <Text style={[theme.typography.h3, {color: theme.colors.textPrimary}, styles.statValue]}>
            {stats.lessonsCompleted}
          </Text>
          <Text style={[theme.typography.caption, {color: theme.colors.textSecondary}]}>
            {t('progress.stats.lessonsCompleted')}
          </Text>
        </Card>

        <Card style={styles.statCard}>
          <Icon name="star" size={24} color={theme.colors.accent} />
          <Text style={[theme.typography.h3, {color: theme.colors.textPrimary}, styles.statValue]}>
            {stats.totalXP}
          </Text>
          <Text style={[theme.typography.caption, {color: theme.colors.textSecondary}]}>
            {t('progress.stats.xpEarned')}
          </Text>
        </Card>
      </ScrollView>

      {/* Recommended Lessons */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[theme.typography.h3, {color: theme.colors.textPrimary}]}>
            {t('home.continueLearning')}
          </Text>
          <TouchableOpacity>
            <Text style={[theme.typography.bodyMedium, {color: theme.colors.primary}]}>
              {t('home.viewAll')}
            </Text>
          </TouchableOpacity>
        </View>

        {recommendedLessons.map(lesson => (
          <Card key={lesson.id} style={styles.lessonCard}>
            <View style={styles.lessonContent}>
              <View style={styles.lessonInfo}>
                <Text style={[theme.typography.h4, {color: theme.colors.textPrimary}]}>
                  {lesson.title}
                </Text>
                <Text style={[theme.typography.bodySmall, {color: theme.colors.textSecondary}]}>
                  {lesson.description}
                </Text>
                <View style={styles.lessonMeta}>
                  <Icon name="time" size={16} color={theme.colors.textSecondary} />
                  <Text
                    style={[
                      theme.typography.caption,
                      {color: theme.colors.textSecondary, marginLeft: 4},
                    ]}>
                    {lesson.estimatedMinutes} min
                  </Text>
                  <Icon
                    name="star"
                    size={16}
                    color={theme.colors.accent}
                    style={{marginLeft: 12}}
                  />
                  <Text
                    style={[
                      theme.typography.caption,
                      {color: theme.colors.textSecondary, marginLeft: 4},
                    ]}>
                    {lesson.xpReward} XP
                  </Text>
                </View>
              </View>
              <TouchableOpacity style={styles.startButton}>
                <Icon name="play-circle" size={48} color={theme.colors.primary} />
              </TouchableOpacity>
            </View>
          </Card>
        ))}
      </View>

      {/* Review Vocabulary */}
      <Card style={styles.reviewCard}>
        <View style={styles.reviewContent}>
          <Icon name="library" size={32} color={theme.colors.secondary} />
          <View style={styles.reviewInfo}>
            <Text style={[theme.typography.h4, {color: theme.colors.textPrimary}]}>
              {t('home.reviewVocabulary')}
            </Text>
            <Text style={[theme.typography.bodySmall, {color: theme.colors.textSecondary}]}>
              {t('home.cardsReady', {count: 0})}
            </Text>
          </View>
          <Icon name="chevron-forward" size={24} color={theme.colors.textSecondary} />
        </View>
      </Card>
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  dailyGoalCard: {
    marginBottom: 24,
  },
  dailyGoalContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  goalInfo: {
    flex: 1,
    marginLeft: 16,
  },
  continueButton: {
    marginTop: 12,
  },
  statsContainer: {
    marginBottom: 24,
  },
  statsContent: {
    gap: 12,
  },
  statCard: {
    width: 120,
    alignItems: 'center',
    padding: 16,
  },
  statValue: {
    marginTop: 8,
    marginBottom: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  lessonCard: {
    marginBottom: 12,
  },
  lessonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lessonInfo: {
    flex: 1,
  },
  lessonMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  startButton: {},
  reviewCard: {
    marginBottom: 24,
  },
  reviewContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewInfo: {
    flex: 1,
    marginLeft: 16,
  },
});

export default HomeScreen;
