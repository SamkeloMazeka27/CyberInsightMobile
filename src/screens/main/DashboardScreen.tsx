import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  FlatList,
} from 'react-native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../../types/navigation';
import { COLORS, SHADOWS } from '../../utils/theme';
import Icon from 'react-native-vector-icons/MaterialIcons';

type DashboardScreenNavigationProp = BottomTabNavigationProp<MainTabParamList, 'Dashboard'>;

type Props = {
  navigation: DashboardScreenNavigationProp;
};

interface ScanHistoryItem {
  id: number;
  url: string;
  score: number;
  date: string;
}

const DashboardScreen = ({ navigation }: Props) => {
  const [greeting, setGreeting] = useState('Good morning');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalData, setModalData] = useState<any>(null);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good morning');
    } else if (hour < 17) {
      setGreeting('Good afternoon');
    } else {
      setGreeting('Good evening');
    }
  }, []);

  const scanHistory: ScanHistoryItem[] = [
    { id: 1, url: 'example.com', score: 78, date: 'Jan 15, 2024' },
    { id: 2, url: 'test-site.org', score: 45, date: 'Jan 14, 2024' },
    { id: 3, url: 'secure-app.io', score: 92, date: 'Jan 12, 2024' },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return COLORS.success;
    if (score >= 60) return COLORS.warning;
    return COLORS.error;
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Poor';
  };

  // Critical Issues Data
  const criticalIssues = [
    { id: 1, title: 'Expired SSL Certificate', severity: 'Critical', url: 'example.com', date: 'Jan 15, 2024' },
    { id: 2, title: 'Missing Security Headers', severity: 'High', url: 'test-site.org', date: 'Jan 14, 2024' },
    { id: 3, title: 'Open Ports Detected', severity: 'Medium', url: 'secure-app.io', date: 'Jan 12, 2024' },
  ];

  // Recommendations Data
  const recommendations = [
    { id: 1, title: 'Enable HTTPS', priority: 'High', description: 'Enable HTTPS to encrypt all traffic' },
    { id: 2, title: 'Add CSP Headers', priority: 'Medium', description: 'Implement Content Security Policy' },
    { id: 3, title: 'Update SSL Certificate', priority: 'High', description: 'SSL certificate expires in 30 days' },
    { id: 4, title: 'Enable HSTS', priority: 'Low', description: 'Add HSTS header for security' },
  ];

  // Reports Data
  const reports = [
    { id: 1, title: 'Security Report - Jan 2024', date: 'Jan 15, 2024', pages: 12, type: 'PDF' },
    { id: 2, title: 'SSL/TLS Analysis', date: 'Jan 10, 2024', pages: 8, type: 'PDF' },
    { id: 3, title: 'Headers Compliance Report', date: 'Jan 5, 2024', pages: 6, type: 'PDF' },
  ];

  // Modal handlers
  const openModal = (data: any) => {
    setModalData(data);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setModalData(null);
  };

  // Stats data with navigation
  const getStats = () => [
    {
      id: 1,
      label: 'Websites Scanned',
      value: '12',
      color: COLORS.primary,
      onPress: () => {
        openModal({
          type: 'scans',
          title: 'Websites Scanned',
          data: scanHistory,
          renderItem: (item: any) => (
            <View style={styles.modalListItem}>
              <View style={styles.modalListLeft}>
                <View style={[styles.modalListDot, { backgroundColor: getScoreColor(item.score) }]} />
                <View>
                  <Text style={styles.modalListTitle}>{item.url}</Text>
                  <Text style={styles.modalListSub}>{item.date}</Text>
                </View>
              </View>
              <Text style={[styles.modalListScore, { color: getScoreColor(item.score) }]}>
                {item.score}%
              </Text>
            </View>
          )
        });
      }
    },
    {
      id: 2,
      label: 'Critical Issues',
      value: '3',
      color: COLORS.error,
      onPress: () => {
        openModal({
          type: 'issues',
          title: 'Critical Issues',
          data: criticalIssues,
          renderItem: (item: any) => (
            <View style={styles.modalListItem}>
              <View style={styles.modalListLeft}>
                <Icon name="error" size={20} color={COLORS.error} />
                <View>
                  <Text style={styles.modalListTitle}>{item.title}</Text>
                  <Text style={styles.modalListSub}>{item.url} • {item.date}</Text>
                </View>
              </View>
              <View style={[styles.modalListBadge, { backgroundColor: COLORS.error + '20' }]}>
                <Text style={[styles.modalListBadgeText, { color: COLORS.error }]}>
                  {item.severity}
                </Text>
              </View>
            </View>
          )
        });
      }
    },
    {
      id: 3,
      label: 'Recommendations',
      value: '8',
      color: COLORS.warning,
      onPress: () => {
        openModal({
          type: 'recommendations',
          title: 'Security Recommendations',
          data: recommendations,
          renderItem: (item: any) => (
            <View style={styles.modalListItem}>
              <View style={styles.modalListLeft}>
                <Icon name="lightbulb" size={20} color={COLORS.warning} />
                <View>
                  <Text style={styles.modalListTitle}>{item.title}</Text>
                  <Text style={styles.modalListSub}>{item.description}</Text>
                </View>
              </View>
              <View style={[styles.modalListBadge, { 
                backgroundColor: item.priority === 'High' ? COLORS.error + '20' : 
                               item.priority === 'Medium' ? COLORS.warning + '20' : 
                               COLORS.success + '20' 
              }]}>
                <Text style={[styles.modalListBadgeText, { 
                  color: item.priority === 'High' ? COLORS.error : 
                         item.priority === 'Medium' ? COLORS.warning : 
                         COLORS.success 
                }]}>
                  {item.priority}
                </Text>
              </View>
            </View>
          )
        });
      }
    },
    {
      id: 4,
      label: 'Reports Generated',
      value: '5',
      color: COLORS.info,
      onPress: () => {
        openModal({
          type: 'reports',
          title: 'Generated Reports',
          data: reports,
          renderItem: (item: any) => (
            <View style={styles.modalListItem}>
              <View style={styles.modalListLeft}>
                <Icon name="description" size={20} color={COLORS.info} />
                <View>
                  <Text style={styles.modalListTitle}>{item.title}</Text>
                  <Text style={styles.modalListSub}>{item.date} • {item.pages} pages</Text>
                </View>
              </View>
              <View style={[styles.modalListBadge, { backgroundColor: COLORS.info + '20' }]}>
                <Text style={[styles.modalListBadgeText, { color: COLORS.info }]}>
                  {item.type}
                </Text>
              </View>
            </View>
          )
        });
      }
    },
  ];

  const stats = getStats();

  return (
    <ScrollView 
      style={styles.container} 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{greeting}</Text>
          <Text style={styles.userName}>Security Admin</Text>
        </View>
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => navigation.navigate('Profile')}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>SA</Text>
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.quickScan}
        onPress={() => navigation.navigate('Scan')}
        activeOpacity={0.8}
      >
        <View style={styles.scanContent}>
          <Text style={styles.scanTitle}>New Security Scan</Text>
          <Text style={styles.scanSubtitle}>
            Analyze a website's security posture
          </Text>
        </View>
        <Text style={styles.arrowText}>→</Text>
      </TouchableOpacity>

      <View style={styles.scoreSection}>
        <Text style={styles.sectionTitle}>Overall Security Score</Text>
        <View style={styles.scoreCard}>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreNumber}>72</Text>
            <Text style={styles.scoreLabel}>/100</Text>
          </View>
          <View style={styles.scoreDetails}>
            <Text style={styles.scoreStatus}>Good</Text>
            <Text style={styles.scoreDescription}>
              Your websites are reasonably secure
            </Text>
            <View style={styles.scoreProgress}>
              <View style={[styles.scoreProgressBar, { width: '72%' }]} />
            </View>
          </View>
        </View>
      </View>

      <View style={styles.statsGrid}>
        {stats.map((stat) => (
          <TouchableOpacity
            key={stat.id}
            style={styles.statCard}
            activeOpacity={0.7}
            onPress={stat.onPress}
          >
            <View style={[styles.statIndicator, { backgroundColor: stat.color + '15' }]} />
            <Text style={[styles.statNumber, { color: stat.color }]}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
            <Text style={[styles.statAction, { color: stat.color }]}>View Details →</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.recentScans}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Scans</Text>
          <TouchableOpacity onPress={() => navigation.navigate('History')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {scanHistory.map((scan) => (
          <TouchableOpacity
            key={scan.id}
            style={styles.scanItem}
            activeOpacity={0.7}
            onPress={() => {
              openModal({
                type: 'scanDetail',
                title: `Scan Details - ${scan.url}`,
                data: [scan],
                renderItem: (item: any) => (
                  <View style={styles.scanDetailContainer}>
                    <View style={styles.scanDetailRow}>
                      <Text style={styles.scanDetailLabel}>Website</Text>
                      <Text style={styles.scanDetailValue}>{item.url}</Text>
                    </View>
                    <View style={styles.scanDetailRow}>
                      <Text style={styles.scanDetailLabel}>Score</Text>
                      <Text style={[styles.scanDetailValue, { color: getScoreColor(item.score) }]}>
                        {item.score}%
                      </Text>
                    </View>
                    <View style={styles.scanDetailRow}>
                      <Text style={styles.scanDetailLabel}>Status</Text>
                      <Text style={[styles.scanDetailValue, { color: getScoreColor(item.score) }]}>
                        {getScoreLabel(item.score)}
                      </Text>
                    </View>
                    <View style={styles.scanDetailRow}>
                      <Text style={styles.scanDetailLabel}>Date</Text>
                      <Text style={styles.scanDetailValue}>{item.date}</Text>
                    </View>
                    <TouchableOpacity 
                      style={[styles.scanDetailButton, { backgroundColor: getScoreColor(item.score) }]}
                      onPress={() => {
                        closeModal();
                        navigation.navigate('History');
                      }}
                    >
                      <Text style={styles.scanDetailButtonText}>View Full Report</Text>
                    </TouchableOpacity>
                  </View>
                )
              });
            }}
          >
            <View style={styles.scanItemLeft}>
              <View style={[styles.scanItemDot, { backgroundColor: getScoreColor(scan.score) }]} />
              <View style={styles.scanItemInfo}>
                <Text style={styles.scanItemUrl}>{scan.url}</Text>
                <Text style={styles.scanItemDate}>{scan.date}</Text>
              </View>
            </View>
            <View style={styles.scanItemScore}>
              <Text style={[styles.scanItemScoreText, { color: getScoreColor(scan.score) }]}>
                {scan.score}%
              </Text>
              <Text style={styles.scanItemScoreLabel}>{getScoreLabel(scan.score)}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Modal for detailed views */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={[styles.modalHeader, { backgroundColor: modalData?.color || COLORS.primary }]}>
              <Text style={styles.modalTitle}>{modalData?.title || 'Details'}</Text>
              <TouchableOpacity onPress={closeModal} style={styles.modalClose}>
                <Icon name="close" size={24} color={COLORS.white} />
              </TouchableOpacity>
            </View>

            <FlatList
              data={modalData?.data || []}
              renderItem={({ item }) => modalData?.renderItem(item)}
              keyExtractor={(item) => item.id.toString()}
              contentContainerStyle={styles.modalList}
              showsVerticalScrollIndicator={false}
            />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
    marginTop: 20,
  },
  greeting: {
    fontSize: 15,
    color: COLORS.textLight,
    marginBottom: 2,
    fontWeight: '400',
  },
  userName: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  profileButton: {
    padding: 4,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  avatarText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '600',
  },
  quickScan: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 32,
    ...SHADOWS.medium,
  },
  scanContent: {
    flex: 1,
  },
  scanTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.white,
  },
  scanSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  arrowText: {
    fontSize: 28,
    color: COLORS.white,
    marginLeft: 12,
    fontWeight: '300',
  },
  scoreSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  scoreCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  scoreCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary + '10',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  scoreNumber: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.primary,
  },
  scoreLabel: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  scoreDetails: {
    flex: 1,
  },
  scoreStatus: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  scoreDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  scoreProgress: {
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    marginTop: 8,
    overflow: 'hidden',
  },
  scoreProgressBar: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statCard: {
    width: '48%',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    marginBottom: 12,
    ...SHADOWS.small,
  },
  statIndicator: {
    width: 32,
    height: 4,
    borderRadius: 2,
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 26,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 2,
    textAlign: 'center',
  },
  statAction: {
    fontSize: 10,
    marginTop: 6,
    fontWeight: '500',
  },
  recentScans: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  seeAll: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  scanItem: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    ...SHADOWS.small,
  },
  scanItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scanItemDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  scanItemInfo: {
    marginLeft: 0,
  },
  scanItemUrl: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '500',
  },
  scanItemDate: {
    color: COLORS.textLight,
    fontSize: 12,
    marginTop: 2,
  },
  scanItemScore: {
    alignItems: 'flex-end',
  },
  scanItemScoreText: {
    fontWeight: '700',
    fontSize: 16,
  },
  scanItemScoreLabel: {
    fontSize: 10,
    color: COLORS.textLight,
    marginTop: 1,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    width: '92%',
    maxHeight: '80%',
    ...SHADOWS.large,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: COLORS.primary,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },
  modalClose: {
    padding: 4,
  },
  modalList: {
    padding: 16,
  },
  modalListItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalListLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  modalListDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  modalListTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  modalListSub: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 1,
  },
  modalListScore: {
    fontSize: 16,
    fontWeight: '700',
  },
  modalListBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  modalListBadgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  // Scan Detail Styles
  scanDetailContainer: {
    padding: 4,
  },
  scanDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  scanDetailLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  scanDetailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  scanDetailButton: {
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  scanDetailButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DashboardScreen;