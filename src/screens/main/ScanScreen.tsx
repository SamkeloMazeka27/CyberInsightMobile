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
  const [scanProgress, setScanProgress] = useState(0);

  const handleScan = () => {
    if (!url) {
      Alert.alert('Error', 'Please enter a website URL');
      return;
    }
    
    setScanning(true);
    setScanProgress(0);
    
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setScanProgress(progress);
      
      if (progress >= 100) {
        clearInterval(interval);
        setScanning(false);
        Alert.alert('Scan Complete', `Security analysis completed for ${url}`);
      }
    }, 300);
  };

  const getProgressColor = () => {
    if (scanProgress < 30) return COLORS.warning;
    if (scanProgress < 70) return COLORS.info;
    return COLORS.success;
  };

  const getStatusText = () => {
    if (scanProgress < 30) return 'Initializing scan...';
    if (scanProgress < 50) return 'Analyzing security headers...';
    if (scanProgress < 70) return 'Checking SSL/TLS certificates...';
    if (scanProgress < 90) return 'Scanning network configuration...';
    return 'Finalizing results...';
  };

  return (
    <ScrollView 
      style={styles.container} 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Security Scan</Text>
        <Text style={styles.subtitle}>Analyze any website's security posture</Text>
      </View>

      <View style={styles.scanCard}>
        <View style={styles.scanInputContainer}>
          <View style={styles.inputWrapper}>
            <Icon name="link" size={20} color={COLORS.primary} style={styles.inputIcon} />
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

        {scanning && (
          <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressText}>{getStatusText()}</Text>
              <Text style={styles.progressPercentage}>{scanProgress}%</Text>
            </View>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { 
                    width: `${scanProgress}%`,
                    backgroundColor: getProgressColor()
                  }
                ]} 
              />
            </View>
          </View>
        )}

        <View style={styles.recentUrls}>
          <Text style={styles.recentLabel}>Quick URLs</Text>
          <View style={styles.recentTags}>
            <TouchableOpacity 
              style={styles.recentTag}
              onPress={() => setUrl('https://example.com')}
            >
              <Text style={styles.recentTagText}>example.com</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.recentTag}
              onPress={() => setUrl('https://test-site.org')}
            >
              <Text style={styles.recentTagText}>test-site.org</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.recentTag}
              onPress={() => setUrl('https://secure-app.io')}
            >
              <Text style={styles.recentTagText}>secure-app.io</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Security Checks</Text>
      <View style={styles.scanTypes}>
        <View style={[styles.scanTypeItem, { borderTopColor: COLORS.success }]}>
          <View style={[styles.scanTypeIcon, { backgroundColor: COLORS.success + '15' }]}>
            <Icon name="security" size={24} color={COLORS.success} />
          </View>
          <Text style={styles.scanTypeText}>SSL/TLS</Text>
          <Text style={styles.scanTypeDesc}>Certificate validation</Text>
        </View>
        
        <View style={[styles.scanTypeItem, { borderTopColor: COLORS.primary }]}>
          <View style={[styles.scanTypeIcon, { backgroundColor: COLORS.primary + '15' }]}>
            <Icon name="http" size={24} color={COLORS.primary} />
          </View>
          <Text style={styles.scanTypeText}>Headers</Text>
          <Text style={styles.scanTypeDesc}>Security headers</Text>
        </View>
        
        <View style={[styles.scanTypeItem, { borderTopColor: COLORS.info }]}>
          <View style={[styles.scanTypeIcon, { backgroundColor: COLORS.info + '15' }]}>
            <Icon name="dns" size={24} color={COLORS.info} />
          </View>
          <Text style={styles.scanTypeText}>DNS</Text>
          <Text style={styles.scanTypeDesc}>DNS configuration</Text>
        </View>
        
        <View style={[styles.scanTypeItem, { borderTopColor: COLORS.warning }]}>
          <View style={[styles.scanTypeIcon, { backgroundColor: COLORS.warning + '15' }]}>
            <Icon name="wifi" size={24} color={COLORS.warning} />
          </View>
          <Text style={styles.scanTypeText}>Network</Text>
          <Text style={styles.scanTypeDesc}>Port & service analysis</Text>
        </View>
        
        <View style={[styles.scanTypeItem, { borderTopColor: COLORS.secondary }]}>
          <View style={[styles.scanTypeIcon, { backgroundColor: COLORS.secondary + '15' }]}>
            <Icon name="public" size={24} color={COLORS.secondary} />
          </View>
          <Text style={styles.scanTypeText}>WHOIS</Text>
          <Text style={styles.scanTypeDesc}>Domain information</Text>
        </View>
        
        <View style={[styles.scanTypeItem, { borderTopColor: COLORS.error }]}>
          <View style={[styles.scanTypeIcon, { backgroundColor: COLORS.error + '15' }]}>
            <Icon name="code" size={24} color={COLORS.error} />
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
    paddingHorizontal: 20,
  },
  contentContainer: {
    paddingTop: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 28,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
  scanCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 20,
    ...SHADOWS.medium,
    marginBottom: 32,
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
    fontSize: 15,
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
    fontSize: 15,
    fontWeight: '600',
  },
  progressContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    flex: 1,
  },
  progressPercentage: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginLeft: 12,
  },
  progressBar: {
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  recentUrls: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  recentLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  recentTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  recentTag: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 14,
    paddingVertical: 8,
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
    justifyContent: 'space-between',
    gap: 12,
  },
  scanTypeItem: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: '48%',
    borderTopWidth: 3,
    ...SHADOWS.small,
  },
  scanTypeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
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