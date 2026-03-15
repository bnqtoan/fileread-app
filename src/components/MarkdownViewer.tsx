import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Modal, Image, TouchableOpacity, Dimensions, ActivityIndicator, Platform } from 'react-native';
import { X } from 'lucide-react-native';
import { useTheme } from '../theme';
import { generateMarkdownHtml } from '../markdown-bundle/html-template';

// Conditionally import WebView (not available on web)
let WebView: React.ComponentType<any> | null = null;
if (Platform.OS !== 'web') {
  WebView = require('react-native-webview').WebView;
}

interface MarkdownViewerProps {
  content: string;
}

interface WebViewMessage {
  type: string;
  src?: string;
}

export function MarkdownViewer({ content }: MarkdownViewerProps) {
  const { colors, name: themeName } = useTheme();
  const [loading, setLoading] = useState(true);
  const [imageModal, setImageModal] = useState<string | null>(null);

  const html = generateMarkdownHtml({
    content,
    theme: themeName,
  });

  const handleMessage = useCallback((event: any) => {
    try {
      const message: WebViewMessage = JSON.parse(event.nativeEvent.data);
      if (message.type === 'image-tap' && message.src) {
        setImageModal(message.src);
      }
    } catch {
      // Ignore invalid messages
    }
  }, []);

  const handleLoadEnd = useCallback(() => {
    setLoading(false);
  }, []);

  // Web platform: use iframe
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <iframe
          srcDoc={html}
          style={{ flex: 1, border: 'none', width: '100%', height: '100%' } as any}
          title="Markdown Preview"
        />
      </View>
    );
  }

  // Native platforms: use WebView
  if (!WebView) {
    return null;
  }

  return (
    <View style={styles.container}>
      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={colors.accentPrimary} />
        </View>
      )}

      <WebView
        source={{ html }}
        style={[styles.webview, loading && styles.hidden]}
        onLoadEnd={handleLoadEnd}
        onMessage={handleMessage}
        originWhitelist={['*']}
        scrollEnabled
        showsVerticalScrollIndicator
        javaScriptEnabled
        domStorageEnabled
        scalesPageToFit={false}
        mixedContentMode="compatibility"
        allowsInlineMediaPlayback
      />

      <Modal
        visible={!!imageModal}
        transparent
        animationType="fade"
        onRequestClose={() => setImageModal(null)}
      >
        <View style={[styles.imageModalOverlay, { backgroundColor: colors.bgPrimary }]}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setImageModal(null)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <X size={28} color={colors.textPrimary} />
          </TouchableOpacity>

          {imageModal && (
            <Image
              source={{ uri: imageModal }}
              style={styles.fullImage}
              resizeMode="contain"
            />
          )}
        </View>
      </Modal>
    </View>
  );
}

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  hidden: {
    opacity: 0,
  },
  loading: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageModalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10,
    padding: 8,
  },
  fullImage: {
    width: width,
    height: height * 0.8,
  },
});
