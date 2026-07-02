import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../../types/navigation';
import { COLORS, SHADOWS } from '../../utils/theme';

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

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good morning</Text>
          <Text style={styles.userName}>Security Admin</Text>
        </View>
        <TouchableOpacity style={styles.profileButton}>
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
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Websites Scanned</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: COLORS.error }]}>3</Text>
          <Text style={styles.statLabel}>Critical Issues</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: COLORS.warning }]}>8</Text>
          <Text style={styles.statLabel}>Recommendations</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: COLORS.info }]}>5</Text>
          <Text style={styles.statLabel}>Reports Generated</Text>
        </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 8,
  },
  greeting: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  profileButton: {
    padding: 4,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  quickScan: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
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
    fontSize: 24,
    color: COLORS.white,
    marginLeft: 12,
  },
  scoreSection: {
    marginBottom: 24,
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
    marginBottom: 24,
  },
  statCard: {
    width: '48%',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    marginRight: '4%',
    ...SHADOWS.small,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 2,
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
});

export default DashboardScreen;