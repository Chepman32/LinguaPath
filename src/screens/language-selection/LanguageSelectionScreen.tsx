import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {Screen, Button} from '@/components/common';
import {useTheme} from '@/hooks/useTheme';
import {useTranslation} from 'react-i18next';
import {useUserStore} from '@/store';
import {getAllLanguages} from '@/database/queries/languageQueries';
import {Language} from '@/types';
import {RootStackParamList} from '@/navigation/AppNavigator';
import {haptics} from '@/utils/haptics';

type NavigationProp = StackNavigationProp<RootStackParamList, 'LanguageSelection'>;

const LanguageSelectionScreen = () => {
  const theme = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const setProfile = useUserStore(state => state.setProfile);

  const [languages, setLanguages] = useState<Language[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  useEffect(() => {
    loadLanguages();
  }, []);

  const loadLanguages = async () => {
    try {
      const langs = await getAllLanguages();
      setLanguages(langs.filter(l => l.available));
    } catch (error) {
      console.error('Error loading languages:', error);
    }
  };

  const handleSelectLanguage = (code: string) => {
    haptics.selection();
    setSelectedLanguage(code);
  };

  const handleContinue = () => {
    if (selectedLanguage) {
      const profile = {
        id: Date.now().toString(),
        nativeLanguage: selectedLanguage,
        targetLanguages: [],
        createdAt: new Date().toISOString(),
      };
      setProfile(profile);
      navigation.navigate('TargetLanguage', {nativeLanguage: selectedLanguage});
    }
  };

  const renderLanguageCard = ({item}: {item: Language}) => {
    const isSelected = selectedLanguage === item.code;

    return (
      <TouchableOpacity
        style={[
          styles.languageCard,
          {
            backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
            borderColor: theme.colors.border,
          },
          theme.shadows.card,
        ]}
        onPress={() => handleSelectLanguage(item.code)}
        activeOpacity={0.7}>
        <Text style={styles.flag}>{item.flag}</Text>
        <Text
          style={[
            styles.languageName,
            theme.typography.h4,
            {color: isSelected ? '#FFFFFF' : theme.colors.textPrimary},
          ]}>
          {item.name}
        </Text>
        <Text
          style={[
            styles.nativeName,
            theme.typography.bodySmall,
            {color: isSelected ? '#FFFFFF' : theme.colors.textSecondary},
          ]}>
          {item.nativeName}
        </Text>
        <Text
          style={[
            styles.learners,
            theme.typography.caption,
            {color: isSelected ? '#FFFFFF' : theme.colors.textTertiary},
          ]}>
          {t('languageSelection.learners', {count: item.learnerCount})}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <Screen scroll>
      <View style={styles.header}>
        <Text style={[styles.step, theme.typography.caption, {color: theme.colors.textSecondary}]}>
          Step 1 of 3
        </Text>
        <Text style={[styles.title, theme.typography.h2, {color: theme.colors.textPrimary}]}>
          {t('languageSelection.nativeTitle')}
        </Text>
        <Text
          style={[styles.subtitle, theme.typography.bodyMedium, {color: theme.colors.textSecondary}]}>
          {t('languageSelection.nativeSubtitle')}
        </Text>
      </View>

      <FlatList
        data={languages}
        renderItem={renderLanguageCard}
        keyExtractor={item => item.code}
        numColumns={3}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        scrollEnabled={false}
      />

      <Button
        title={t('common.continue')}
        onPress={handleContinue}
        disabled={!selectedLanguage}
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
  subtitle: {
    marginBottom: 16,
  },
  grid: {
    paddingBottom: 16,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  languageCard: {
    flex: 1,
    aspectRatio: 1,
    marginHorizontal: 4,
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  flag: {
    fontSize: 32,
    marginBottom: 8,
  },
  languageName: {
    textAlign: 'center',
    marginBottom: 4,
  },
  nativeName: {
    textAlign: 'center',
    marginBottom: 4,
  },
  learners: {
    textAlign: 'center',
  },
  button: {
    marginTop: 24,
  },
});

export default LanguageSelectionScreen;
