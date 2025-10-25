import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput} from 'react-native';
import {Screen, Card} from '@/components/common';
import {useTheme} from '@/hooks/useTheme';
import {useTranslation} from 'react-i18next';
import {useUserStore, useVocabularyStore} from '@/store';
import {getWordsByLanguage} from '@/database/queries/wordQueries';
import {Word} from '@/types';
import Icon from 'react-native-vector-icons/Ionicons';

const VocabularyScreen = () => {
  const theme = useTheme();
  const {t} = useTranslation();

  const profile = useUserStore(state => state.profile);
  const setWords = useVocabularyStore(state => state.setWords);

  const [words, setWordsState] = useState<Word[]>([]);
  const [filteredWords, setFilteredWords] = useState<Word[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState<'all' | 'learning' | 'mastered' | 'weak'>('all');

  useEffect(() => {
    loadWords();
  }, [profile]);

  useEffect(() => {
    filterWords();
  }, [searchQuery, selectedTab, words]);

  const loadWords = async () => {
    if (profile && profile.targetLanguages.length > 0) {
      try {
        const wordsData = await getWordsByLanguage(profile.targetLanguages[0]);
        setWords(wordsData);
        setWordsState(wordsData);
      } catch (error) {
        console.error('Error loading words:', error);
      }
    }
  };

  const filterWords = () => {
    let filtered = words;

    if (searchQuery) {
      filtered = filtered.filter(
        word =>
          word.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
          word.translation.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    setFilteredWords(filtered);
  };

  const tabs = [
    {key: 'all', label: t('vocabulary.all')},
    {key: 'learning', label: t('vocabulary.learning')},
    {key: 'mastered', label: t('vocabulary.mastered')},
    {key: 'weak', label: t('vocabulary.weak')},
  ];

  const renderWordCard = ({item}: {item: Word}) => (
    <Card style={styles.wordCard}>
      <View style={styles.wordContent}>
        <View style={styles.wordInfo}>
          <Text style={[theme.typography.h4, {color: theme.colors.textPrimary}]}>
            {item.word}
          </Text>
          <Text style={[theme.typography.bodyMedium, {color: theme.colors.textSecondary}]}>
            {item.translation}
          </Text>
          <View style={styles.tags}>
            <View style={[styles.tag, {backgroundColor: theme.colors.surface}]}>
              <Text style={[theme.typography.caption, {color: theme.colors.textSecondary}]}>
                {item.partOfSpeech}
              </Text>
            </View>
            <View style={[styles.tag, {backgroundColor: theme.colors.surface}]}>
              <Text style={[theme.typography.caption, {color: theme.colors.textSecondary}]}>
                {item.category}
              </Text>
            </View>
          </View>
        </View>
        <TouchableOpacity>
          <Icon name="volume-high" size={32} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>
    </Card>
  );

  return (
    <Screen style={styles.container}>
      {/* Header */}
      <Text style={[theme.typography.h2, {color: theme.colors.textPrimary}, styles.title]}>
        {t('vocabulary.title')}
      </Text>

      {/* Search Bar */}
      <View style={[styles.searchBar, {backgroundColor: theme.colors.surface}]}>
        <Icon name="search" size={20} color={theme.colors.textSecondary} />
        <TextInput
          style={[theme.typography.bodyMedium, {color: theme.colors.textPrimary, flex: 1, marginLeft: 8}]}
          placeholder={t('vocabulary.search')}
          placeholderTextColor={theme.colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.tab,
              selectedTab === tab.key && {borderBottomColor: theme.colors.primary},
            ]}
            onPress={() => setSelectedTab(tab.key as any)}>
            <Text
              style={[
                theme.typography.bodyMedium,
                {
                  color:
                    selectedTab === tab.key ? theme.colors.primary : theme.colors.textSecondary,
                },
              ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Word List */}
      <FlatList
        data={filteredWords}
        renderItem={renderWordCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Icon name="book-outline" size={64} color={theme.colors.textTertiary} />
            <Text style={[theme.typography.bodyMedium, {color: theme.colors.textSecondary}]}>
              No words found
            </Text>
          </View>
        }
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 0,
  },
  title: {
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 16,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  list: {
    paddingHorizontal: 20,
  },
  wordCard: {
    marginBottom: 12,
  },
  wordContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  wordInfo: {
    flex: 1,
  },
  tags: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 8,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 48,
  },
});

export default VocabularyScreen;
