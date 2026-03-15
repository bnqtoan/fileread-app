import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
  Dimensions,
} from 'react-native';
import { Copy, Rows, FileSpreadsheet, X } from 'lucide-react-native';
import * as Clipboard from 'expo-clipboard';
import { useTheme } from '../theme';
import { CsvData, formatRowAsCsv } from '../parsers/csv-parser';

interface CsvViewerProps {
  data: CsvData;
}

interface CellPosition {
  rowIndex: number;
  colIndex: number;
  value: string;
}

const CELL_MIN_WIDTH = 100;
const CELL_HEIGHT = 44;
const HEADER_HEIGHT = 48;

export function CsvViewer({ data }: CsvViewerProps) {
  const { colors } = useTheme();
  const [selectedCell, setSelectedCell] = useState<CellPosition | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState<string | null>(null);
  const [horizontalOffset, setHorizontalOffset] = useState(0);

  const cellWidth = useMemo(() => {
    const screenWidth = Dimensions.get('window').width;
    const minCellWidth = Math.max(CELL_MIN_WIDTH, screenWidth / Math.min(data.columnCount, 4));
    return minCellWidth;
  }, [data.columnCount]);

  const totalWidth = cellWidth * data.columnCount;

  const handleCellLongPress = useCallback((rowIndex: number, colIndex: number, value: string) => {
    setSelectedCell({ rowIndex, colIndex, value });
    setMenuVisible(true);
  }, []);

  const handleCopyCell = async () => {
    if (selectedCell) {
      await Clipboard.setStringAsync(selectedCell.value);
      showCopied('cell');
    }
    setMenuVisible(false);
  };

  const handleCopyRow = async () => {
    if (selectedCell) {
      const row = data.rows[selectedCell.rowIndex];
      const csv = formatRowAsCsv(data.headers, row);
      await Clipboard.setStringAsync(csv);
      showCopied('row');
    }
    setMenuVisible(false);
  };

  const handleCopyColumn = async () => {
    if (selectedCell) {
      const colValues = data.rows.map(row => row[selectedCell.colIndex] || '');
      const header = data.headers[selectedCell.colIndex];
      await Clipboard.setStringAsync(`${header}\n${colValues.join('\n')}`);
      showCopied('column');
    }
    setMenuVisible(false);
  };

  const showCopied = (type: string) => {
    setCopiedMessage(`Copied ${type}`);
    setTimeout(() => setCopiedMessage(null), 1500);
  };

  const renderHeader = () => (
    <View style={[styles.headerRow, { backgroundColor: colors.bgSecondary }]}>
      <ScrollView
        horizontal
        scrollEnabled={false}
        contentOffset={{ x: horizontalOffset, y: 0 }}
        showsHorizontalScrollIndicator={false}
      >
        <View style={[styles.row, { width: totalWidth }]}>
          {data.headers.map((header, index) => (
            <View
              key={index}
              style={[
                styles.headerCell,
                { width: cellWidth, borderRightColor: colors.bgTertiary },
              ]}
            >
              <Text
                style={[styles.headerText, { color: colors.textPrimary }]}
                numberOfLines={1}
              >
                {header}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );

  const renderRow = ({ item, index }: { item: string[]; index: number }) => (
    <View
      style={[
        styles.row,
        { width: totalWidth },
        index % 2 === 1 && { backgroundColor: colors.bgSecondary },
      ]}
    >
      {item.map((cell, colIndex) => (
        <Pressable
          key={colIndex}
          onLongPress={() => handleCellLongPress(index, colIndex, cell)}
          delayLongPress={300}
          style={({ pressed }) => [
            styles.cell,
            { width: cellWidth, borderRightColor: colors.bgTertiary },
            pressed && { backgroundColor: colors.bgActive },
            selectedCell?.rowIndex === index &&
              selectedCell?.colIndex === colIndex && {
                backgroundColor: `${colors.accentPrimary}20`,
              },
          ]}
        >
          <Text
            style={[styles.cellText, { color: colors.textPrimary }]}
            numberOfLines={2}
          >
            {cell}
          </Text>
        </Pressable>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      {renderHeader()}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator
        onScroll={(e) => setHorizontalOffset(e.nativeEvent.contentOffset.x)}
        scrollEventThrottle={16}
      >
        <FlatList
          data={data.rows}
          renderItem={renderRow}
          keyExtractor={(_, index) => index.toString()}
          style={{ width: totalWidth }}
          initialNumToRender={20}
          maxToRenderPerBatch={20}
          windowSize={10}
          getItemLayout={(_, index) => ({
            length: CELL_HEIGHT,
            offset: CELL_HEIGHT * index,
            index,
          })}
        />
      </ScrollView>

      {/* Copy Menu */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setMenuVisible(false)}>
          <View style={[styles.menu, { backgroundColor: colors.bgSecondary }]}>
            <View style={[styles.menuHeader, { borderBottomColor: colors.bgTertiary }]}>
              <Text style={[styles.menuTitle, { color: colors.textSecondary }]} numberOfLines={1}>
                {selectedCell?.value || ''}
              </Text>
              <TouchableOpacity onPress={() => setMenuVisible(false)}>
                <X size={20} color={colors.textMuted} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.menuItem} onPress={handleCopyCell}>
              <Copy size={20} color={colors.textSecondary} />
              <Text style={[styles.menuLabel, { color: colors.textPrimary }]}>Copy cell</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={handleCopyRow}>
              <Rows size={20} color={colors.textSecondary} />
              <Text style={[styles.menuLabel, { color: colors.textPrimary }]}>Copy row as CSV</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem} onPress={handleCopyColumn}>
              <FileSpreadsheet size={20} color={colors.textSecondary} />
              <Text style={[styles.menuLabel, { color: colors.textPrimary }]}>Copy column</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>

      {/* Toast */}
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
  headerRow: {
    height: HEADER_HEIGHT,
    borderBottomWidth: 1,
  },
  row: {
    flexDirection: 'row',
    height: CELL_HEIGHT,
  },
  headerCell: {
    height: HEADER_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRightWidth: 1,
  },
  headerText: {
    fontSize: 13,
    fontWeight: '600',
  },
  cell: {
    height: CELL_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRightWidth: 1,
  },
  cellText: {
    fontSize: 14,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  menu: {
    width: '100%',
    maxWidth: 300,
    borderRadius: 12,
    overflow: 'hidden',
  },
  menuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  menuTitle: {
    fontSize: 13,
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
  menuLabel: {
    fontSize: 15,
    fontWeight: '500',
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
