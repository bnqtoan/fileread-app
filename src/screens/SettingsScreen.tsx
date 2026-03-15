import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Moon, Sun, Smartphone, Check } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme, useThemePreference } from '../theme/ThemeProvider';
import { ThemePreference } from '../storage/theme-store';

interface ThemeOptionProps {
  label: string;
  value: ThemePreference;
  icon: React.ReactNode;
  selected: boolean;
  onPress: () => void;
}

function ThemeOption({ label, icon, selected, onPress }: ThemeOptionProps) {
  const theme = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.option,
        { backgroundColor: theme.colors.bgSecondary },
        selected && { borderColor: theme.colors.accentPrimary, borderWidth: 2 },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.optionContent}>
        {icon}
        <Text style={[styles.optionLabel, { color: theme.colors.textPrimary }]}>
          {label}
        </Text>
      </View>
      {selected && <Check size={20} color={theme.colors.accentPrimary} />}
    </TouchableOpacity>
  );
}

export function SettingsScreen() {
  const theme = useTheme();
  const navigation = useNavigation();
  const { preference, setPreference } = useThemePreference();

  const themeOptions: { label: string; value: ThemePreference; icon: React.ReactNode }[] = [
    {
      label: 'Dark',
      value: 'dark',
      icon: <Moon size={22} color={theme.colors.textSecondary} />,
    },
    {
      label: 'Light',
      value: 'light',
      icon: <Sun size={22} color={theme.colors.textSecondary} />,
    },
    {
      label: 'System',
      value: 'system',
      icon: <Smartphone size={22} color={theme.colors.textSecondary} />,
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.bgPrimary }]} edges={['top']}>
      <View style={[styles.header, { borderBottomColor: theme.colors.bgTertiary }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.headerButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <ArrowLeft size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.colors.textPrimary }]}>
          Settings
        </Text>
        <View style={styles.headerButton} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>
          APPEARANCE
        </Text>

        <View style={styles.optionsContainer}>
          {themeOptions.map((option) => (
            <ThemeOption
              key={option.value}
              label={option.label}
              value={option.value}
              icon={option.icon}
              selected={preference === option.value}
              onPress={() => setPreference(option.value)}
            />
          ))}
        </View>

        <Text style={[styles.hint, { color: theme.colors.textMuted }]}>
          {preference === 'system'
            ? 'Theme will follow your device settings'
            : `Using ${preference} theme`}
        </Text>

        <View style={styles.footer}>
          <Text style={[styles.version, { color: theme.colors.textMuted }]}>
            Fileread v1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
  },
  headerButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  optionsContainer: {
    gap: 8,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  hint: {
    fontSize: 13,
    marginTop: 12,
    textAlign: 'center',
  },
  footer: {
    marginTop: 48,
    alignItems: 'center',
  },
  version: {
    fontSize: 12,
  },
});
