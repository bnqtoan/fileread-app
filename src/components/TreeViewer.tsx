import React, { useState, useMemo, useCallback } from 'react';
import { View, StyleSheet, Text, FlatList } from 'react-native';
import { useTheme } from '../theme';
import { FlattenedNode } from '../types/tree-node';
import { flattenTree } from '../parsers/json-parser';
import { TreeNodeItem } from './TreeNode';
import { CopyMenu } from './CopyMenu';
import { SearchBar } from './SearchBar';

interface TreeViewerProps {
  data: unknown;
  searchEnabled?: boolean;
}

export function TreeViewer({ data, searchEnabled = true }: TreeViewerProps) {
  const { colors, spacing } = useTheme();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => {
    // Auto-expand first 2 levels
    const initial = new Set<string>();
    initial.add('root-0');
    return initial;
  });
  const [selectedNode, setSelectedNode] = useState<FlattenedNode | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedMessage, setCopiedMessage] = useState<string | null>(null);

  const flatNodes = useMemo(() => {
    return flattenTree(data, expandedIds);
  }, [data, expandedIds]);

  const filteredNodes = useMemo(() => {
    if (!searchQuery.trim()) return flatNodes;

    const query = searchQuery.toLowerCase();
    const matchingIds = new Set<string>();

    // Find all matching nodes and their ancestors
    flatNodes.forEach(node => {
      const keyMatch = node.key.toLowerCase().includes(query);
      const valueMatch = node.value !== null && String(node.value).toLowerCase().includes(query);

      if (keyMatch || valueMatch) {
        matchingIds.add(node.id);
        // Add all ancestors
        let parentId = node.parentId;
        while (parentId) {
          matchingIds.add(parentId);
          const parent = flatNodes.find(n => n.id === parentId);
          parentId = parent?.parentId || null;
        }
      }
    });

    // Auto-expand to show matches
    if (matchingIds.size > 0) {
      setExpandedIds(prev => {
        const next = new Set(prev);
        matchingIds.forEach(id => next.add(id));
        return next;
      });
    }

    return flatNodes.filter(node => matchingIds.has(node.id));
  }, [flatNodes, searchQuery]);

  const handleToggle = useCallback((id: string) => {
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleLongPress = useCallback((node: FlattenedNode) => {
    setSelectedNode(node);
    setMenuVisible(true);
  }, []);

  const handleCopied = (type: string) => {
    setCopiedMessage(`Copied ${type}`);
    setTimeout(() => setCopiedMessage(null), 1500);
  };

  const renderItem = useCallback(
    ({ item }: { item: FlattenedNode }) => (
      <TreeNodeItem
        node={item}
        onToggle={handleToggle}
        onLongPress={handleLongPress}
        searchQuery={searchQuery}
      />
    ),
    [handleToggle, handleLongPress, searchQuery]
  );

  return (
    <View style={styles.container}>
      {searchEnabled && (
        <View style={[styles.searchContainer, { paddingHorizontal: spacing.md }]}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search keys or values..."
          />
        </View>
      )}

      <FlatList
        data={filteredNodes}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: spacing.xxl }}
        initialNumToRender={30}
        maxToRenderPerBatch={20}
        windowSize={10}
        removeClippedSubviews
        getItemLayout={(_, index) => ({
          length: 40,
          offset: 40 * index,
          index,
        })}
      />

      <CopyMenu
        node={selectedNode}
        originalData={data}
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        onCopied={handleCopied}
      />

      {copiedMessage && (
        <View style={[styles.toast, { backgroundColor: colors.accentSuccess }]}>
          <Text style={styles.toastText}>{copiedMessage}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    paddingVertical: 8,
  },
  toast: {
    position: 'absolute',
    bottom: 32,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  toastText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
});
