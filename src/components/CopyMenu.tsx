import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Pressable } from 'react-native';
import { Copy, Key, Navigation, FileJson, X } from 'lucide-react-native';
import * as Clipboard from 'expo-clipboard';
import { useTheme } from '../theme';
import { FlattenedNode } from '../types/tree-node';

interface CopyMenuProps {
  node: FlattenedNode | null;
  originalData: unknown;
  visible: boolean;
  onClose: () => void;
  onCopied: (type: string) => void;
}

export function CopyMenu({ node, originalData, visible, onClose, onCopied }: CopyMenuProps) {
  const { colors } = useTheme();

  if (!node) return null;

  const getValueAtPath = (data: unknown, path: string): unknown => {
    const parts = path.split('.').slice(1);
    let current = data;

    for (const part of parts) {
      if (current === null || current === undefined) return undefined;
      const arrayMatch = part.match(/^\[(\d+)\]$/);
      if (arrayMatch) {
        const index = parseInt(arrayMatch[1], 10);
        if (Array.isArray(current)) {
          current = current[index];
        } else {
          return undefined;
        }
      } else {
        current = (current as Record<string, unknown>)[part];
      }
    }
    return current;
  };

  const copyValue = async () => {
    const value = getValueAtPath(originalData, node.path);
    const text = typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value);
    await Clipboard.setStringAsync(text);
    onCopied('value');
    onClose();
  };

  const copyKey = async () => {
    await Clipboard.setStringAsync(node.key);
    onCopied('key');
    onClose();
  };

  const copyPath = async () => {
    await Clipboard.setStringAsync(node.path);
    onCopied('path');
    onClose();
  };

  const copyJson = async () => {
    const value = getValueAtPath(originalData, node.path);
    await Clipboard.setStringAsync(JSON.stringify(value, null, 2));
    onCopied('JSON');
    onClose();
  };

  const menuItems = [
    { icon: Copy, label: 'Copy value', action: copyValue },
    { icon: Key, label: 'Copy key', action: copyKey },
    { icon: Navigation, label: 'Copy path', subtitle: node.path, action: copyPath },
    { icon: FileJson, label: 'Copy as JSON', action: copyJson },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <View style={[styles.menu, { backgroundColor: colors.bgSecondary }]}>
          <View style={[styles.header, { borderBottomColor: colors.bgTertiary }]}>
            <Text style={[styles.headerText, { color: colors.textSecondary }]} numberOfLines={1}>
              {node.key}
            </Text>
            <TouchableOpacity onPress={onClose} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <X size={20} color={colors.textMuted} />
            </TouchableOpacity>
          </View>

          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.label}
              style={[
                styles.menuItem,
                index < menuItems.length - 1 && { borderBottomColor: colors.bgTertiary, borderBottomWidth: 1 },
              ]}
              onPress={item.action}
              activeOpacity={0.7}
            >
              <item.icon size={20} color={colors.textSecondary} />
              <View style={styles.menuItemText}>
                <Text style={[styles.menuLabel, { color: colors.textPrimary }]}>
                  {item.label}
                </Text>
                {item.subtitle && (
                  <Text style={[styles.menuSubtitle, { color: colors.textMuted }]} numberOfLines={1}>
                    {item.subtitle}
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  menu: {
    width: '100%',
    maxWidth: 320,
    borderRadius: 12,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerText: {
    fontSize: 14,
    fontFamily: 'monospace',
    flex: 1,
    marginRight: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  menuItemText: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: '500',
  },
  menuSubtitle: {
    fontSize: 12,
    marginTop: 2,
    fontFamily: 'monospace',
  },
});
