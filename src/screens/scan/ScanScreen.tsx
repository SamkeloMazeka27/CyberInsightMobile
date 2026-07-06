import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { scanService } from "../../services/scanService";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
  Modal,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../../utils/theme';

const ScanScreen = () => {
  const navigation = useNavigation<any>();
  const [url, setUrl] = useState('');
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResults, setScanResults] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

const handleScan = async () => {
  if (!url.trim()) {
    Alert.alert("Error", "Please enter a website URL");
    return;
  }

  try {
    setScanning(true);
    setScanProgress(20);
    setScanResults(null);
    setModalVisible(false);

    setScanProgress(40);

    const results = await scanService.scan(url);

    setScanProgress(100);

    setScanResults(results);

    setScanning(false); 

    navigation.navigate("Results", {
    report: results,
    });

  } catch (error) {
    setScanning(false);

    Alert.alert(
      "Scan Failed",
      "Unable to scan this website. Please try again."
    );

    console.error(error);
  }
};
  const generateScanResults = (url: string) => {
    const isSecure = url.includes('secure') || url.includes('example');
    const randomScore = isSecure ? 85 + Math.floor(Math.random() * 15) : 40 + Math.floor(Math.random() * 40);
    
    return {
      overallScore: randomScore,
      overallStatus: randomScore >= 80 ? 'Secure' : randomScore >= 60 ? 'Needs Improvement' : 'Vulnerable',
      checks: [
        {
          name: 'SSL/TLS',
          status: randomScore >= 75 ? 'Passed' : randomScore >= 50 ? 'Warning' : 'Failed',
          details: randomScore >= 75 ? 'Valid certificate, strong encryption' : 
                    randomScore >= 50 ? 'Certificate expires soon' : 'Invalid or missing certificate',
          icon: 'security',
          color: randomScore >= 75 ? COLORS.success : randomScore >= 50 ? COLORS.warning : COLORS.error,
        },
        {
          name: 'Security Headers',
          status: randomScore >= 70 ? 'Passed' : randomScore >= 45 ? 'Warning' : 'Failed',
          details: randomScore >= 70 ? 'All security headers present' : 
                    randomScore >= 45 ? 'Missing some security headers' : 'Critical headers missing',
          icon: 'http',
          color: randomScore >= 70 ? COLORS.success : randomScore >= 45 ? COLORS.warning : COLORS.error,
        },
        {
          name: 'DNS Configuration',
          status: randomScore >= 65 ? 'Passed' : randomScore >= 40 ? 'Warning' : 'Failed',
          details: randomScore >= 65 ? 'DNS properly configured' : 
                    randomScore >= 40 ? 'DNS configuration issues' : 'DNS misconfigured',
          icon: 'dns',
          color: randomScore >= 65 ? COLORS.success : randomScore >= 40 ? COLORS.warning : COLORS.error,
        },
        {
          name: 'Network Security',
          status: randomScore >= 60 ? 'Passed' : randomScore >= 35 ? 'Warning' : 'Failed',
          details: randomScore >= 60 ? 'No open ports detected' : 
                    randomScore >= 35 ? 'Some services exposed' : 'Critical services exposed',
          icon: 'wifi',
          color: randomScore >= 60 ? COLORS.success : randomScore >= 35 ? COLORS.warning : COLORS.error,
        },
        {
          name: 'WHOIS Information',
          status: randomScore >= 55 ? 'Passed' : randomScore >= 30 ? 'Warning' : 'Failed',
          details: randomScore >= 55 ? 'Domain information verified' : 
                    randomScore >= 30 ? 'Domain registration issues' : 'Domain information missing',
          icon: 'public',
          color: randomScore >= 55 ? COLORS.success : randomScore >= 30 ? COLORS.warning : COLORS.error,
        },
        {
          name: 'Technologies',
          status: randomScore >= 50 ? 'Passed' : randomScore >= 30 ? 'Warning' : 'Failed',
          details: randomScore >= 50 ? 'No vulnerable technologies detected' : 
                    randomScore >= 30 ? 'Outdated technologies found' : 'Vulnerable technologies detected',
          icon: 'code',
          color: randomScore >= 50 ? COLORS.success : randomScore >= 30 ? COLORS.warning : COLORS.error,
        },
      ]
    };
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'Passed': return 'check-circle';
      case 'Warning': return 'warning';
      case 'Failed': return 'error';
      default: return 'info';
    }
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

  const closeModal = () => {
    setModalVisible(false);
  };

  const renderCheckItem = ({ item }: { item: any }) => (
    <View style={[styles.modalCheckItem, { borderLeftColor: item.color }]}>
      <View style={styles.modalCheckHeader}>
        <View style={styles.modalCheckHeaderLeft}>
          <Icon name={item.icon} size={18} color={item.color} />
          <Text style={styles.modalCheckName}>{item.name}</Text>
        </View>
        <View style={[styles.modalCheckStatus, { backgroundColor: item.color + '20' }]}>
          <Icon name={getStatusIcon(item.status)} size={12} color={item.color} />
          <Text style={[styles.modalCheckStatusText, { color: item.color }]}>{item.status}</Text>
        </View>
      </View>
      <Text style={styles.modalCheckDetails}>{item.details}</Text>
    </View>
  );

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
          <Text style={styles.scanTypeDesc}>Port and service analysis</Text>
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

      {/* Results Modal - No Emojis */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <View style={[styles.modalHeader, { 
              backgroundColor: scanResults?.overallScore >= 80 ? COLORS.success : 
                             scanResults?.overallScore >= 60 ? COLORS.warning : 
                             COLORS.error 
            }]}>
              <View>
                <Text style={styles.modalTitle}>Scan Complete</Text>
                <Text style={styles.modalSubtitle}>{url}</Text>
              </View>
              <TouchableOpacity onPress={closeModal} style={styles.modalClose}>
                <Icon name="close" size={24} color={COLORS.white} />
              </TouchableOpacity>
            </View>

            {/* Modal Body */}
            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              {scanResults && (
                <>
                  {/* Overall Score */}
                  <View style={styles.modalOverallCard}>
                    <View style={styles.modalOverallScore}>
                      <View style={styles.modalOverallScoreCircle}>
                        <Text style={[styles.modalOverallScoreNumber, { 
                          color: scanResults.overallScore >= 80 ? COLORS.success : 
                                 scanResults.overallScore >= 60 ? COLORS.warning : 
                                 COLORS.error 
                        }]}>
                          {scanResults.overallScore}%
                        </Text>
                      </View>
                      <View style={styles.modalOverallDetails}>
                        <Text style={styles.modalOverallStatusLabel}>Overall Status</Text>
                        <Text style={[styles.modalOverallStatus, { 
                          color: scanResults.overallScore >= 80 ? COLORS.success : 
                                 scanResults.overallScore >= 60 ? COLORS.warning : 
                                 COLORS.error 
                        }]}>
                          {scanResults.overallStatus}
                        </Text>
                        <Text style={styles.modalOverallDescription}>
                          {scanResults.overallScore >= 80 ? 'Your website is well secured.' :
                           scanResults.overallScore >= 60 ? 'Some improvements are needed.' :
                           'Security issues detected - take action immediately.'}
                        </Text>
                      </View>
                    </View>
                  </View>

                  {/* Individual Checks */}
                  <Text style={styles.modalChecksTitle}>Security Checks Detail</Text>
                  <FlatList
                    data={scanResults.checks}
                    renderItem={renderCheckItem}
                    keyExtractor={(item, index) => index.toString()}
                    scrollEnabled={false}
                  />
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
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
    marginTop: 50,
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
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    width: '92%',
    maxHeight: '85%',
    ...SHADOWS.large,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.white,
  },
  modalSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  modalClose: {
    padding: 4,
  },
  modalBody: {
    padding: 16,
    maxHeight: '70%',
  },
  modalOverallCard: {
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  modalOverallScore: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalOverallScoreCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.cardBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  modalOverallScoreNumber: {
    fontSize: 24,
    fontWeight: '700',
  },
  modalOverallDetails: {
    flex: 1,
  },
  modalOverallStatusLabel: {
    fontSize: 11,
    color: COLORS.textLight,
  },
  modalOverallStatus: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 2,
  },
  modalOverallDescription: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  modalChecksTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  modalCheckItem: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 10,
    padding: 12,
    marginBottom: 6,
    borderLeftWidth: 4,
    ...SHADOWS.small,
  },
  modalCheckHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalCheckHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modalCheckName: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  modalCheckStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 3,
  },
  modalCheckStatusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  modalCheckDetails: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginLeft: 26,
  },
});

export default ScanScreen;