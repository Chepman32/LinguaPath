import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Switch} from 'react-native';
import {Screen, Card} from '@/components/common';
import {useTheme} from '@/hooks/useTheme';
import {useTranslation} from 'react-i18next';
import {useThemeStore, useSettingsStore} from '@/store';
import Icon from 'react-native-vector-icons/Ionicons';
import {haptics} from '@/utils/haptics';

const SettingsScreen = () => {
  const theme = useTheme();
  const {t} = useTranslation();

  const themeMode = useThemeStore(state => state.themeMode);
  const setThemeMode = useThemeStore(state => state.setThemeMode);

  const soundEffects = useSettingsStore(state => state.soundEffects);
  const hapticFeedback = useSettingsStore(state => state.hapticFeedback);
  const audioAutoPlay = useSettingsStore(state => state.audioAutoPlay);
  const updateSettings = useSettingsStore(state => state.updateSettings);

  const handleToggleSoundEffects = (value: boolean) => {
    updateSettings({soundEffects: value});
  };

  const handleToggleHaptic = (value: boolean) => {
    if (value) haptics.medium();
    updateSettings({hapticFeedback: value});
  };

  const handleToggleAutoPlay = (value: boolean) => {
    updateSettings({audioAutoPlay: value});
  };

  const settingsSections = [
    {
      title: t('settings.appearance'),
      items: [
        {
          icon: 'color-palette',
          label: t('settings.theme'),
          value: themeMode,
          type: 'select' as const,
          options: ['light', 'dark', 'auto'],
          onSelect: setThemeMode,
        },
      ],
    },
    {
      title: t('settings.learning'),
      items: [
        {
          icon: 'volume-high',
          label: 'Audio Auto-play',
          value: audioAutoPlay,
          type: 'toggle' as const,
          onToggle: handleToggleAutoPlay,
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: 'musical-notes',
          label: t('settings.soundEffects'),
          value: soundEffects,
          type: 'toggle' as const,
          onToggle: handleToggleSoundEffects,
        },
        {
          icon: 'phone-portrait',
          label: t('settings.hapticFeedback'),
          value: hapticFeedback,
          type: 'toggle' as const,
          onToggle: handleToggleHaptic,
        },
      ],
    },
    {
      title: t('settings.about'),
      items: [
        {
          icon: 'information-circle',
          label: 'App Version',
          value: '1.0.0',
          type: 'info' as const,
        },
      ],
    },
  ];

  return (
    <Screen scroll>
      <Text style={[theme.typography.h2, {color: theme.colors.textPrimary}, styles.title]}>
        {t('settings.title')}
      </Text>

      {settingsSections.map((section, sectionIndex) => (
        <View key={sectionIndex} style={styles.section}>
          <Text
            style={[
              theme.typography.overline,
              {color: theme.colors.textSecondary},
              styles.sectionTitle,
            ]}>
            {section.title}
          </Text>

          <Card noPadding>
            {section.items.map((item, itemIndex) => (
              <View key={itemIndex}>
                <View style={styles.settingItem}>
                  <View style={styles.settingLeft}>
                    <View
                      style={[styles.iconContainer, {backgroundColor: theme.colors.surface}]}>
                      <Icon name={item.icon} size={20} color={theme.colors.primary} />
                    </View>
                    <Text
                      style={[
                        theme.typography.bodyMedium,
                        {color: theme.colors.textPrimary},
                      ]}>
                      {item.label}
                    </Text>
                  </View>

                  {item.type === 'toggle' && (
                    <Switch
                      value={item.value as boolean}
                      onValueChange={item.onToggle}
                      trackColor={{
                        false: theme.colors.border,
                        true: theme.colors.primary + '80',
                      }}
                      thumbColor={item.value ? theme.colors.primary : theme.colors.surface}
                    />
                  )}

                  {item.type === 'select' && (
                    <TouchableOpacity style={styles.selectButton}>
                      <Text
                        style={[
                          theme.typography.bodySmall,
                          {color: theme.colors.textSecondary},
                        ]}>
                        {item.value as string}
                      </Text>
                      <Icon name="chevron-forward" size={20} color={theme.colors.textSecondary} />
                    </TouchableOpacity>
                  )}

                  {item.type === 'info' && (
                    <Text
                      style={[
                        theme.typography.bodySmall,
                        {color: theme.colors.textSecondary},
                      ]}>
                      {item.value as string}
                    </Text>
                  )}

                  {item.type === 'navigate' && (
                    <Icon name="chevron-forward" size={20} color={theme.colors.textSecondary} />
                  )}
                </View>
                {itemIndex < section.items.length - 1 && (
                  <View style={[styles.divider, {backgroundColor: theme.colors.border}]} />
                )}
              </View>
            ))}
          </Card>
        </View>
      ))}
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: {
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  divider: {
    height: 1,
    marginLeft: 64,
  },
});

export default SettingsScreen;
