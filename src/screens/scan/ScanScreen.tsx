import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { scanService } from "../../services/scanService";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
  Modal,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../../utils/theme';
import styles from "./ScanScreen.styles";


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
    switch (status) {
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

        <TouchableOpacity
          style={[styles.scanTypeItem, { borderTopColor: COLORS.success }]}
          activeOpacity={0.85}
          onPress={() =>
            navigation.navigate("SecurityInfo", {
              title: "SSL / TLS",
            })
          }
        >
          <View
            style={[
              styles.scanTypeIcon,
              { backgroundColor: COLORS.success + "15" },
            ]}
          >
            <Icon name="security" size={24} color={COLORS.success} />
          </View>

          <Text style={styles.scanTypeText}>SSL/TLS</Text>

          <Text style={styles.scanTypeDesc}>
            Certificate validation
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.scanTypeItem, { borderTopColor: COLORS.primary }]}
          activeOpacity={0.85}
          onPress={() =>
            navigation.navigate("SecurityInfo", {
              title: "Security Headers",
            })
          }
        >
          <View
            style={[
              styles.scanTypeIcon,
              { backgroundColor: COLORS.primary + "15" },
            ]}
          >
            <Icon name="http" size={24} color={COLORS.primary} />
          </View>

          <Text style={styles.scanTypeText}>Headers</Text>

          <Text style={styles.scanTypeDesc}>
            Security headers
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.scanTypeItem, { borderTopColor: COLORS.info }]}
          activeOpacity={0.85}
          onPress={() =>
            navigation.navigate("SecurityInfo", {
              title: "DNS Intelligence",
            })
          }
        >
          <View
            style={[
              styles.scanTypeIcon,
              { backgroundColor: COLORS.info + "15" },
            ]}
          >
            <Icon name="dns" size={24} color={COLORS.info} />
          </View>

          <Text style={styles.scanTypeText}>DNS</Text>

          <Text style={styles.scanTypeDesc}>
            DNS configuration
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.scanTypeItem, { borderTopColor: COLORS.warning }]}
          activeOpacity={0.85}
          onPress={() =>
            navigation.navigate("SecurityInfo", {
              title: "Network Ports",
            })
          }
        >
          <View
            style={[
              styles.scanTypeIcon,
              { backgroundColor: COLORS.warning + "15" },
            ]}
          >
            <Icon name="wifi" size={24} color={COLORS.warning} />
          </View>

          <Text style={styles.scanTypeText}>Network</Text>

          <Text style={styles.scanTypeDesc}>
            Port and service analysis
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.scanTypeItem, { borderTopColor: COLORS.secondary }]}
          activeOpacity={0.85}
          onPress={() =>
            navigation.navigate("SecurityInfo", {
              title: "Domain (WHOIS)",
            })
          }
        >
          <View
            style={[
              styles.scanTypeIcon,
              { backgroundColor: COLORS.secondary + "15" },
            ]}
          >
            <Icon name="public" size={24} color={COLORS.secondary} />
          </View>

          <Text style={styles.scanTypeText}>WHOIS</Text>

          <Text style={styles.scanTypeDesc}>
            Domain information
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.scanTypeItem, { borderTopColor: COLORS.error }]}
          activeOpacity={0.85}
          onPress={() =>
            navigation.navigate("SecurityInfo", {
              title: "Technologies",
            })
          }
        >
          <View
            style={[
              styles.scanTypeIcon,
              { backgroundColor: COLORS.error + "15" },
            ]}
          >
            <Icon name="code" size={24} color={COLORS.error} />
          </View>

          <Text style={styles.scanTypeText}>Technologies</Text>

          <Text style={styles.scanTypeDesc}>
            Tech stack detection
          </Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
};




export default ScanScreen;