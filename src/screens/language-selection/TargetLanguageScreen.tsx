import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {Screen, Button} from '@/components/common';
import {useTheme} from '@/hooks/useTheme';
import {useTranslation} from 'react-i18next';
import {useUserStore} from '@/store';
import {getAllLanguages} from '@/database/queries/languageQueries';
import {Language} from '@/types';
import {RootStackParamList} from '@/navigation/AppNavigator';
import {haptics} from '@/utils/haptics';
import Icon from 'react-native-vector-icons/Ionicons';

type NavigationProp = StackNavigationProp<RootStackParamList, 'TargetLanguage'>;
type RoutePropType = RouteProp<RootStackParamList, 'TargetLanguage'>;

const TargetLanguageScreen = () => {
  const theme = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const {nativeLanguage} = route.params;
  const addTargetLanguage = useUserStore(state => state.addTargetLanguage);

  const [languages, setLanguages] = useState<Language[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);

  useEffect(() => {
    loadLanguages();
  }, []);

  const loadLanguages = async () => {
    try {
      const langs = await getAllLanguages();
      // Filter out native language
      setLanguages(langs.filter(l => l.available && l.code !== nativeLanguage));
    } catch (error) {
      console.error('Error loading languages:', error);
    }
  };

  const handleSelectLanguage = (code: string) => {
    haptics.selection();
    if (selectedLanguages.includes(code)) {
      setSelectedLanguages(selectedLanguages.filter(l => l !== code));
    } else {
      setSelectedLanguages([...selectedLanguages, code]);
    }
  };

  const handleContinue = () => {
    if (selectedLanguages.length > 0) {
      // Add all selected languages to profile
      selectedLanguages.forEach(lang => addTargetLanguage(lang));
      navigation.navigate('GoalSetting');
    }
  };

  const renderLanguageCard = ({item}: {item: Language}) => {
    const isSelected = selectedLanguages.includes(item.code);

    return (
      <TouchableOpacity
        style={[
          styles.languageCard,
          {
            backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
            borderColor: isSelected ? theme.colors.primary : theme.colors.border,
          },
          theme.shadows.card,
        ]}
        onPress={() => handleSelectLanguage(item.code)}
        activeOpacity={0.7}>
        {isSelected && (
          <View style={styles.checkmark}>
            <Icon name="checkmark-circle" size={24} color="#FFFFFF" />
          </View>
        )}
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
        <View style={styles.difficulty}>
          {Array.from({length: item.difficulty}).map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {backgroundColor: isSelected ? '#FFFFFF' : theme.colors.primary},
              ]}
            />
          ))}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <Screen scroll>
      <View style={styles.header}>
        <Text style={[styles.step, theme.typography.caption, {color: theme.colors.textSecondary}]}>
          Step 2 of 3
        </Text>
        <Text style={[styles.title, theme.typography.h2, {color: theme.colors.textPrimary}]}>
          {t('languageSelection.targetTitle')}
        </Text>
        <Text
          style={[styles.subtitle, theme.typography.bodyMedium, {color: theme.colors.textSecondary}]}>
          {t('languageSelection.targetSubtitle')}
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
        disabled={selectedLanguages.length === 0}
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
    aspectRatio: 0.9,
    marginHorizontal: 4,
    borderRadius: 16,
    borderWidth: 2,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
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
    marginBottom: 8,
  },
  difficulty: {
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  button: {
    marginTop: 24,
  },
});

export default TargetLanguageScreen;
