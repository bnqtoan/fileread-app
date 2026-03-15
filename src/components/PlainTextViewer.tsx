import React, { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../theme';
import { parseLines, ParsedLine } from './plain-text-parser';

interface PlainTextViewerProps {
  content: string;
  showLineNumbers?: boolean;
  highlightEnv?: boolean;
}

export function PlainTextViewer({
  content,
  showLineNumbers = true,
  highlightEnv = false,
}: PlainTextViewerProps) {
  const { colors } = useTheme();

  const lines = useMemo((): ParsedLine[] => {
    return parseLines(content, highlightEnv ?? false);
  }, [content, highlightEnv]);

  const lineNumberWidth = useMemo(() => {
    const maxLineNumber = lines.length;
    return Math.max(3, String(maxLineNumber).length) * 10 + 16;
  }, [lines.length]);

  const renderLine = (line: ParsedLine) => {
    // ENV highlighting
    if (line.envKey !== undefined) {
      return (
        <Text style={styles.lineContent}>
          <Text style={[styles.envKey, { color: colors.syntaxKey }]}>{line.envKey}</Text>
          <Text style={{ color: colors.syntaxBracket }}>=</Text>
          <Text style={[styles.envValue, { color: colors.syntaxString }]}>{line.envValue}</Text>
        </Text>
      );
    }

    // Comment highlighting for ENV files
    if (highlightEnv && line.content.startsWith('#')) {
      return (
        <Text style={[styles.lineContent, styles.comment, { color: colors.textMuted }]}>
          {line.content}
        </Text>
      );
    }

    // Plain text
    return (
      <Text style={[styles.lineContent, { color: colors.textPrimary }]}>
        {line.content || ' '}
      </Text>
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator
      horizontal={false}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator
        contentContainerStyle={styles.horizontalContent}
      >
        <View style={styles.codeContainer}>
          {lines.map((line) => (
            <View key={line.number} style={styles.line}>
              {showLineNumbers && (
                <Text
                  style={[
                    styles.lineNumber,
                    { color: colors.textMuted, width: lineNumberWidth },
                  ]}
                >
                  {line.number}
                </Text>
              )}
              {renderLine(line)}
            </View>
          ))}
        </View>
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
  },
  horizontalContent: {
    flexGrow: 1,
  },
  codeContainer: {
    padding: 12,
    minWidth: '100%',
  },
  line: {
    flexDirection: 'row',
    minHeight: 22,
  },
  lineNumber: {
    fontFamily: 'monospace',
    fontSize: 13,
    textAlign: 'right',
    paddingRight: 12,
    opacity: 0.5,
  },
  lineContent: {
    fontFamily: 'monospace',
    fontSize: 14,
    lineHeight: 22,
    flexShrink: 0,
  },
  envKey: {
    fontWeight: '500',
  },
  envValue: {},
  comment: {
    fontStyle: 'italic',
  },
});
