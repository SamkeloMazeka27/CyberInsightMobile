import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../../utils/theme';

const ScanScreen = () => {
  const [url, setUrl] = useState('');
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    if (!url) {
      Alert.alert('Error', 'Please enter a website URL');
      return;
    }
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      Alert.alert('Scan Complete', `Security analysis completed for ${url}`);
    }, 3000);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Security Scan</Text>
        <Text style={styles.subtitle}>Analyze any website's security posture</Text>
      </View>

      <View style={styles.scanCard}>
        <View style={styles.scanInputContainer}>
          <View style={styles.inputWrapper}>
            <Icon name="link" size={20} color={COLORS.textLight} style={styles.inputIcon} />
            <TextInput
              style={styles.scanInput}
              placeholder="https://example.com"
              placeholderTextColor={COLORS.textLight}
              value={url}
              onChangeText={setUrl}
              autoCapitalize="none"
              keyboardType="url"
            />
          </View>
          <TouchableOpacity
            style={[styles.scanButton, scanning && styles.scanButtonDisabled]}
            onPress={handleScan}
            disabled={scanning}
          >
            {scanning ? (
              <ActivityIndicator color={COLORS.white} size="small" />
            ) : (
              <Text style={styles.scanButtonText}>Scan</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.recentUrls}>
          <Text style={styles.recentLabel}>Recent scans:</Text>
          <View style={styles.recentTags}>
            <TouchableOpacity style={styles.recentTag}>
              <Text style={styles.recentTagText}>example.com</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.recentTag}>
              <Text style={styles.recentTagText}>test-site.org</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Security Checks</Text>
      <View style={styles.scanTypes}>
        <View style={styles.scanTypeItem}>
          <View style={styles.scanTypeIcon}>
            <Icon name="security" size={28} color={COLORS.primary} />
          </View>
          <Text style={styles.scanTypeText}>SSL/TLS</Text>
          <Text style={styles.scanTypeDesc}>Certificate validation</Text>
        </View>
        <View style={styles.scanTypeItem}>
          <View style={styles.scanTypeIcon}>
            <Icon name="http" size={28} color={COLORS.primary} />
          </View>
          <Text style={styles.scanTypeText}>Headers</Text>
          <Text style={styles.scanTypeDesc}>Security headers check</Text>
        </View>
        <View style={styles.scanTypeItem}>
          <View style={styles.scanTypeIcon}>
            <Icon name="dns" size={28} color={COLORS.primary} />
          </View>
          <Text style={styles.scanTypeText}>DNS</Text>
          <Text style={styles.scanTypeDesc}>DNS configuration</Text>
        </View>
        <View style={styles.scanTypeItem}>
          <View style={styles.scanTypeIcon}>
            <Icon name="wifi" size={28} color={COLORS.primary} />
          </View>
          <Text style={styles.scanTypeText}>Network</Text>
          <Text style={styles.scanTypeDesc}>Port and service analysis</Text>
        </View>
        <View style={styles.scanTypeItem}>
          <View style={styles.scanTypeIcon}>
            <Icon name="public" size={28} color={COLORS.primary} />
          </View>
          <Text style={styles.scanTypeText}>WHOIS</Text>
          <Text style={styles.scanTypeDesc}>Domain information</Text>
        </View>
        <View style={styles.scanTypeItem}>
          <View style={styles.scanTypeIcon}>
            <Icon name="code" size={28} color={COLORS.primary} />
          </View>
          <Text style={styles.scanTypeText}>Technologies</Text>
          <Text style={styles.scanTypeDesc}>Tech stack detection</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },
  header: {
    marginBottom: 24,
    marginTop: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  scanCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 20,
    ...SHADOWS.medium,
    marginBottom: 24,
  },
  scanInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  inputIcon: {
    paddingLeft: 16,
  },
  scanInput: {
    flex: 1,
    padding: 14,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  scanButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.small,
  },
  scanButtonDisabled: {
    opacity: 0.7,
  },
  scanButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  recentUrls: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  recentLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 8,
  },
  recentTags: {
    flexDirection: 'row',
    gap: 8,
  },
  recentTag: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  recentTagText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  scanTypes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  scanTypeItem: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: '48%',
    ...SHADOWS.small,
  },
  scanTypeIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  scanTypeText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '500',
  },
  scanTypeDesc: {
    color: COLORS.textLight,
    fontSize: 10,
    marginTop: 2,
    textAlign: 'center',
  },
});

export default ScanScreen;