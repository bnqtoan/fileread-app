import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import { ChevronRight, ChevronDown } from 'lucide-react-native';
import { useTheme } from '../theme';
import { FlattenedNode } from '../types/tree-node';
import { formatValue } from '../parsers/json-parser';

interface TreeNodeProps {
  node: FlattenedNode;
  onToggle: (id: string) => void;
  onLongPress: (node: FlattenedNode) => void;
  searchQuery?: string;
}

function TreeNodeComponent({ node, onToggle, onLongPress, searchQuery }: TreeNodeProps) {
  const { colors, spacing } = useTheme();

  const indent = node.depth * spacing.md;
  const isMatch = searchQuery && (
    node.key.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (node.value !== null && String(node.value).toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getValueColor = () => {
    switch (node.type) {
      case 'string':
        return colors.syntaxString;
      case 'number':
        return colors.syntaxNumber;
      case 'boolean':
        return colors.syntaxBoolean;
      case 'null':
        return colors.syntaxNull;
      default:
        return colors.textPrimary;
    }
  };

  const renderValue = () => {
    if (node.hasChildren) {
      const bracket = node.type === 'array' ? '[]' : '{}';
      const count = node.childCount || 0;
      return (
        <Text style={[styles.meta, { color: colors.textMuted }]}>
          {bracket} {count} {count === 1 ? 'item' : 'items'}
        </Text>
      );
    }
    return (
      <Text style={[styles.value, { color: getValueColor() }]} numberOfLines={1}>
        {formatValue(node.value, node.type)}
      </Text>
    );
  };

  return (
    <Pressable
      onLongPress={() => onLongPress(node)}
      delayLongPress={300}
      style={({ pressed }) => [
        styles.container,
        { paddingLeft: indent + spacing.md },
        pressed && { backgroundColor: colors.bgActive },
        isMatch && { backgroundColor: `${colors.accentPrimary}15` },
      ]}
    >
      {node.hasChildren ? (
        <TouchableOpacity
          onPress={() => onToggle(node.id)}
          style={styles.chevron}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          {node.isExpanded ? (
            <ChevronDown size={16} color={colors.textMuted} />
          ) : (
            <ChevronRight size={16} color={colors.textMuted} />
          )}
        </TouchableOpacity>
      ) : (
        <View style={styles.chevronPlaceholder} />
      )}

      <Text style={[styles.key, { color: colors.syntaxKey }]} numberOfLines={1}>
        {node.key}
      </Text>

      <Text style={[styles.colon, { color: colors.syntaxBracket }]}>: </Text>

      {renderValue()}
    </Pressable>
  );
}

export const TreeNodeItem = memo(TreeNodeComponent);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingRight: 16,
    minHeight: 40,
  },
  chevron: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  chevronPlaceholder: {
    width: 20,
    marginRight: 4,
  },
  key: {
    fontFamily: 'monospace',
    fontSize: 14,
    flexShrink: 0,
  },
  colon: {
    fontFamily: 'monospace',
    fontSize: 14,
  },
  value: {
    fontFamily: 'monospace',
    fontSize: 14,
    flex: 1,
  },
  meta: {
    fontFamily: 'monospace',
    fontSize: 12,
    flex: 1,
  },
});
