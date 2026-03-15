import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FileJson, FileCode, FileText, Table, File } from 'lucide-react-native';
import { useTheme } from '../theme';
import { FileHistoryItem as FileHistoryItemType, FileFormat } from '../types/file-history';
import { formatFileSize, formatRelativeTime } from '../storage/file-history';

interface FileHistoryItemProps {
  item: FileHistoryItemType;
  onPress: (item: FileHistoryItemType) => void;
}

const formatIcons: Record<FileFormat, typeof FileJson> = {
  json: FileJson,
  yaml: FileCode,
  markdown: FileText,
  csv: Table,
  pdf: File,
  txt: FileText,
  unknown: File,
};

const formatColors: Record<FileFormat, string> = {
  json: '#58A6FF',
  yaml: '#58A6FF',
  markdown: '#7EE787',
  csv: '#D29922',
  pdf: '#F85149',
  txt: '#8B949E',
  unknown: '#8B949E',
};

export function FileHistoryItemComponent({ item, onPress }: FileHistoryItemProps) {
  const { colors } = useTheme();
  const Icon = formatIcons[item.format];
  const iconColor = formatColors[item.format];

  const pathParts = item.path.split('/');
  const directory = pathParts.slice(0, -1).join('/') || '~';

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.bgSecondary }]}
      onPress={() => onPress(item)}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: colors.bgTertiary }]}>
        <Icon size={24} color={iconColor} />
      </View>
      <View style={styles.content}>
        <Text style={[styles.name, { color: colors.textPrimary }]} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={[styles.meta, { color: colors.textSecondary }]} numberOfLines={1}>
          {directory} {'\u2022'} {formatFileSize(item.size)}
        </Text>
        <Text style={[styles.time, { color: colors.textMuted }]}>
          {formatRelativeTime(item.openedAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 2,
  },
  meta: {
    fontSize: 12,
    marginBottom: 2,
  },
  time: {
    fontSize: 10,
  },
});
