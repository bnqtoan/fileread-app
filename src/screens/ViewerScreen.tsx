import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, MoreVertical } from 'lucide-react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useTheme } from '../theme';
import { TreeViewer, MarkdownViewer, CsvViewer, PlainTextViewer } from '../components';
import { parseCsv, CsvData } from '../parsers/csv-parser';
import { RootStackParamList } from '../navigation/types';
import { detectFormat } from '../parsers/format-detector';
import { parseYaml } from '../parsers/yaml-parser';
import { addToHistory } from '../storage/file-history';
import { FileFormat } from '../types/file-history';

type ViewerRouteProp = RouteProp<RootStackParamList, 'Viewer'>;

export function ViewerScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const route = useRoute<ViewerRouteProp>();
  const { uri, name } = route.params;

  const [data, setData] = useState<unknown>(null);
  const [csvData, setCsvData] = useState<CsvData | null>(null);
  const [rawContent, setRawContent] = useState<string>('');
  const [format, setFormat] = useState<FileFormat>('unknown');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadFile();
  }, [uri]);

  const loadFile = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(uri);
      const content = await response.text();
      const detectedFormat = detectFormat(name, content);
      setFormat(detectedFormat);

      setRawContent(content);

      let parsedData: unknown = null;
      if (detectedFormat === 'json') {
        parsedData = JSON.parse(content);
        setData(parsedData);
      } else if (detectedFormat === 'yaml') {
        parsedData = parseYaml(content);
        setData(parsedData);
      } else if (detectedFormat === 'markdown') {
        // Markdown uses raw content
      } else if (detectedFormat === 'csv') {
        const parsed = parseCsv(content);
        setCsvData(parsed);
      } else if (detectedFormat === 'txt' || detectedFormat === 'unknown') {
        // Plain text uses raw content
      } else {
        setError(`Unsupported format: ${detectedFormat}`);
        return;
      }

      // Add to history
      addToHistory({
        path: uri,
        name,
        format: detectedFormat,
        size: content.length,
        uri,
      });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.accentPrimary} />
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.center}>
          <Text style={[styles.errorText, { color: colors.accentError }]}>{error}</Text>
        </View>
      );
    }

    if (data && (format === 'json' || format === 'yaml')) {
      return <TreeViewer data={data} />;
    }

    if (format === 'markdown' && rawContent) {
      return <MarkdownViewer content={rawContent} />;
    }

    if (format === 'csv' && csvData) {
      return <CsvViewer data={csvData} />;
    }

    if ((format === 'txt' || format === 'unknown') && rawContent) {
      const isEnvFile = name.toLowerCase().endsWith('.env') || name.toLowerCase().startsWith('.env');
      return (
        <PlainTextViewer
          content={rawContent}
          showLineNumbers
          highlightEnv={isEnvFile}
        />
      );
    }

    return (
      <View style={styles.center}>
        <Text style={{ color: colors.textSecondary }}>Unsupported format</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bgPrimary }]} edges={['top']}>
      <View style={[styles.header, { borderBottomColor: colors.bgTertiary }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.headerButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <ArrowLeft size={24} color={colors.textPrimary} />
        </TouchableOpacity>

        <View style={styles.headerTitle}>
          <Text style={[styles.filename, { color: colors.textPrimary }]} numberOfLines={1}>
            {name}
          </Text>
          <Text style={[styles.format, { color: colors.textSecondary }]}>
            {format.toUpperCase()}
          </Text>
        </View>

        <TouchableOpacity style={styles.headerButton}>
          <MoreVertical size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {renderContent()}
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
    alignItems: 'center',
  },
  filename: {
    fontSize: 16,
    fontWeight: '600',
  },
  format: {
    fontSize: 10,
    marginTop: 2,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
});
