import React, { useState, useCallback, useMemo } from 'react';
import { View, FlatList, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Trash2, Settings, Plus } from 'lucide-react-native';
import { Platform } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../theme/ThemeProvider';
import { SearchBar, FileHistoryItemComponent, EmptyState } from '../components';
import { FileHistoryItem } from '../types/file-history';
import { getFileHistory, clearHistory, searchHistory, addToHistory } from '../storage/file-history';
import { RootStackParamList } from '../navigation/types';

type HomeNavProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export function HomeScreen() {
  const navigation = useNavigation<HomeNavProp>();
  const { colors, spacing } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [history, setHistory] = useState<FileHistoryItem[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  const loadHistory = () => {
    setHistory(getFileHistory());
  };

  const filteredHistory = useMemo(() => {
    if (!searchQuery.trim()) return history;
    return searchHistory(searchQuery);
  }, [history, searchQuery]);

  const handleFilePress = (item: FileHistoryItem) => {
    if (item.uri || item.path) {
      navigation.navigate('Viewer', {
        uri: item.uri || item.path,
        name: item.name,
      });
    }
  };

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Remove all files from history? Files will not be deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            clearHistory();
            loadHistory();
          },
        },
      ]
    );
  };

  const addDemoFiles = () => {
    const demos = [
      { name: 'config.json', format: 'json' as const, content: '{"name":"Fileread","version":"1.0.0","settings":{"theme":"dark","notifications":true}}' },
      { name: 'data.yaml', format: 'yaml' as const, content: 'name: Fileread\nversion: 1.0.0\nsettings:\n  theme: dark\n  notifications: true' },
      { name: 'readme.md', format: 'markdown' as const, content: '# Fileread\n\nA mobile file viewer for AI-generated files.\n\n## Features\n\n- JSON/YAML viewer\n- Markdown preview\n- CSV tables\n- Plain text with line numbers' },
      { name: 'users.csv', format: 'csv' as const, content: 'id,name,email,role\n1,Alice,alice@example.com,admin\n2,Bob,bob@example.com,user\n3,Charlie,charlie@example.com,user' },
      { name: '.env', format: 'txt' as const, content: 'DATABASE_URL=postgres://localhost:5432/app\nAPI_KEY=sk-1234567890\nDEBUG=true\nPORT=3000' },
    ];
    demos.forEach(d => {
      const dataUri = `data:text/plain;base64,${btoa(d.content)}`;
      addToHistory({ path: dataUri, name: d.name, format: d.format, size: d.content.length, uri: dataUri });
    });
    loadHistory();
  };

  const renderItem = ({ item }: { item: FileHistoryItem }) => (
    <FileHistoryItemComponent item={item} onPress={handleFilePress} />
  );

  const renderEmpty = () => (
    <EmptyState
      title="No files yet"
      subtitle="Open a file from another app using the share button"
    />
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bgPrimary }]} edges={['top']}>
      <View style={[styles.header, { paddingHorizontal: spacing.md }]}>
        <View style={styles.headerTitle}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search files..."
          />
        </View>
        <View style={styles.headerActions}>
          {Platform.OS === 'web' && history.length === 0 && (
            <TouchableOpacity onPress={addDemoFiles} style={styles.headerIcon}>
              <Plus size={22} color={colors.accentPrimary} />
            </TouchableOpacity>
          )}
          {history.length > 0 && (
            <TouchableOpacity onPress={handleClearHistory} style={styles.headerIcon}>
              <Trash2 size={22} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={styles.headerIcon}>
            <Settings size={22} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filteredHistory}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={[
          styles.list,
          { paddingHorizontal: spacing.md },
          filteredHistory.length === 0 && styles.listEmpty,
        ]}
        showsVerticalScrollIndicator={false}
      />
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
    paddingVertical: 12,
    gap: 12,
  },
  headerTitle: {
    flex: 1,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 16,
  },
  headerIcon: {
    padding: 4,
  },
  list: {
    paddingBottom: 24,
  },
  listEmpty: {
    flex: 1,
  },
});
