import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Modal,
  FlatList,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../../utils/theme';
import { scanService } from "../../services/scanService";



const { width } = Dimensions.get('window');

const HistoryScreen = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedScan, setSelectedScan] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const data = await scanService.getHistory();

      setHistory(data);
    } catch (error) {
      console.log(error);

      Alert.alert(
        "Error",
        "Failed to load scan history."
      );
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return COLORS.success;
    if (score >= 60) return COLORS.warning;
    return COLORS.error;
  };

  const getScoreStatus = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Attention';
  };

  const getStatusIcon = (score: number) => {
    if (score >= 80) return 'check-circle';
    if (score >= 60) return 'info';
    return 'warning';
  };

  const filters = ['All', 'Excellent', 'Good', 'Needs Attention', 'Critical'];

  const filteredHistory =
    selectedFilter === "All"
      ? history
      : history.filter(
        item =>
          getScoreStatus(item.security_score) === selectedFilter ||
          (selectedFilter === "Critical" &&
            item.security_score < 40)
      );

  const openDetails = (item: any) => {
    setSelectedScan(item);
    setModalVisible(true);
  };

  const closeDetails = () => {
    setModalVisible(false);
    setSelectedScan(null);
  };

  const renderHistoryItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.historyItem}
      activeOpacity={0.7}
      onPress={() => openDetails(item)}
    >
      <View style={styles.historyItemLeft}>
        <View style={[styles.historyItemIcon, { backgroundColor: getScoreColor(item.security_score) + '20' }]}>
          <Icon
            name={getStatusIcon(item.security_score)}
            size={20}
            color={getScoreColor(item.security_score)}
          />
        </View>
        <View style={styles.historyItemInfo}>
          <Text style={styles.historyItemUrl}>{item.url}</Text>
          <View style={styles.historyItemMeta}>
            <Text style={styles.historyItemDate}>
              {new Date(item.created_at).toLocaleDateString()}
            </Text>


          </View>
        </View>
      </View>
      <View style={styles.historyItemRight}>
        <Text
          style={[
            styles.historyItemScore,
            { color: getScoreColor(item.security_score) },
          ]}
        >
          {item.security_score}%
        </Text>
        <Text
          style={[
            styles.historyItemStatus,
            { color: getScoreColor(item.security_score) },
          ]}
        >
          {item.grade}
        </Text>
      </View>
    </TouchableOpacity>
  );
  const getFilterCount = (filter: string) => {
    if (filter === "All") return history.length;

    if (filter === "Critical") {
      return history.filter(item => item.security_score < 40).length;
    }

    return history.filter(
      item => getScoreStatus(item.security_score) === filter
    ).length;
  };
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Scan History</Text>
          <Text style={styles.subtitle}>View all your past security scans</Text>
        </View>
        <View style={styles.headerStats}>
          <View style={styles.headerStat}>
            <Text style={styles.headerStatNumber}>{history.length}</Text>
            <Text style={styles.headerStatLabel}>Total</Text>
          </View>
          <View style={styles.headerStatDivider} />
          <View style={styles.headerStat}>
            <Text style={[styles.headerStatNumber, { color: COLORS.success }]}>
              {history.filter(item => item.security_score >= 80).length}
            </Text>
            <Text style={styles.headerStatLabel}>Secure</Text>
          </View>
        </View>
      </View>

      <View style={styles.filterWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterContainer}
          contentContainerStyle={styles.filterContent}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                selectedFilter === filter && styles.filterButtonActive
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text style={[
                styles.filterText,
                selectedFilter === filter && styles.filterTextActive
              ]}>
                {filter}
              </Text>
              <View style={[
                styles.filterBadge,
                selectedFilter === filter && styles.filterBadgeActive
              ]}>
                <Text style={[
                  styles.filterBadgeText,
                  selectedFilter === filter && styles.filterBadgeTextActive
                ]}>
                  {getFilterCount(filter)}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredHistory}
        renderItem={renderHistoryItem}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="history" size={48} color={COLORS.textLight} />
            <Text style={styles.emptyText}>No scans found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
          </View>
        }
      />

      {/* Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeDetails}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={[styles.modalHeader, { backgroundColor: selectedScan ? getScoreColor(selectedScan.score) : COLORS.primary }]}>
              <View style={styles.modalHeaderLeft}>
                <Icon name="receipt" size={24} color={COLORS.white} />
                <Text style={styles.modalTitle}>Scan Report</Text>
              </View>
              <TouchableOpacity onPress={closeDetails} style={styles.modalClose}>
                <Icon name="close" size={24} color={COLORS.white} />
              </TouchableOpacity>
            </View>

            {selectedScan && (
              <ScrollView style={styles.modalBody}>
                <View style={styles.modalUrlSection}>
                  <Text style={styles.modalUrlLabel}>Website</Text>
                  <Text style={styles.modalUrl}>{selectedScan.url}</Text>
                </View>

                <View style={styles.modalStatsGrid}>
                  <View style={styles.modalStatCard}>
                    <Text style={[styles.modalStatValue, { color: getScoreColor(selectedScan.score) }]}>
                      {selectedScan.score}%
                    </Text>
                    <Text style={styles.modalStatLabel}>Security Score</Text>
                  </View>
                  <View style={styles.modalStatCard}>
                    <Text style={styles.modalStatValue}>{selectedScan.checks}</Text>
                    <Text style={styles.modalStatLabel}>Checks Performed</Text>
                  </View>
                  <View style={styles.modalStatCard}>
                    <Text style={styles.modalStatValue}>{selectedScan.duration}</Text>
                    <Text style={styles.modalStatLabel}>Scan Duration</Text>
                  </View>
                  <View style={styles.modalStatCard}>
                    <Text style={[styles.modalStatValue, { color: getScoreColor(selectedScan.score) }]}>
                      {selectedScan.status}
                    </Text>
                    <Text style={styles.modalStatLabel}>Status</Text>
                  </View>
                </View>

                <View style={styles.modalDivider} />

                <Text style={styles.modalSubtitle}>Scan Details</Text>
                <View style={styles.modalDetailRow}>
                  <Text style={styles.modalDetailLabel}>Date</Text>
                  <Text style={styles.modalDetailValue}>{selectedScan.date}</Text>
                </View>
                <View style={styles.modalDetailRow}>
                  <Text style={styles.modalDetailLabel}>Total Checks</Text>
                  <Text style={styles.modalDetailValue}>{selectedScan.checks}</Text>
                </View>
                <View style={styles.modalDetailRow}>
                  <Text style={styles.modalDetailLabel}>Score Status</Text>
                  <Text style={[styles.modalDetailValue, { color: getScoreColor(selectedScan.score) }]}>
                    {getScoreStatus(selectedScan.score)}
                  </Text>
                </View>

                <TouchableOpacity
                  style={[styles.modalButton, { backgroundColor: getScoreColor(selectedScan.score) }]}
                  onPress={() => {
                    closeDetails();
                    Alert.alert('Full Report', `Generating detailed report for ${selectedScan.url}`);
                  }}
                >
                  <Text style={styles.modalButtonText}>View Full Report</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  headerStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerStat: {
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  headerStatNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  headerStatLabel: {
    fontSize: 10,
    color: COLORS.textLight,
    marginTop: 1,
  },
  headerStatDivider: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.border,
  },
  filterWrapper: {
    marginVertical: 16,
  },
  filterContainer: {
    flexGrow: 0,
  },
  filterContent: {
    paddingRight: 20,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
    minWidth: 80,
    justifyContent: 'center',
  },
  filterButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  filterTextActive: {
    color: COLORS.white,
  },
  filterBadge: {
    backgroundColor: COLORS.background,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 10,
    marginLeft: 6,
    minWidth: 20,
    alignItems: 'center',
  },
  filterBadgeActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  filterBadgeText: {
    fontSize: 10,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  filterBadgeTextActive: {
    color: COLORS.white,
  },
  listContent: {
    paddingBottom: 20,
  },
  historyItem: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    ...SHADOWS.small,
  },
  historyItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  historyItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  historyItemInfo: {
    flex: 1,
  },
  historyItemUrl: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '500',
  },
  historyItemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  historyItemDate: {
    color: COLORS.textLight,
    fontSize: 12,
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: COLORS.textLight,
    marginHorizontal: 6,
  },
  historyItemDuration: {
    color: COLORS.textLight,
    fontSize: 12,
  },
  historyItemRight: {
    alignItems: 'flex-end',
    marginLeft: 12,
  },
  historyItemScore: {
    fontWeight: '700',
    fontSize: 18,
  },
  historyItemStatus: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 4,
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
  modalHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },
  modalClose: {
    padding: 4,
  },
  modalBody: {
    padding: 20,
  },
  modalUrlSection: {
    marginBottom: 16,
  },
  modalUrlLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    fontWeight: '500',
  },
  modalUrl: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  modalStatsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  modalStatCard: {
    width: '48%',
    backgroundColor: COLORS.background,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modalStatValue: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  modalStatLabel: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 2,
  },
  modalDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },
  modalSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  modalDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalDetailLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  modalDetailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  modalButton: {
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  modalButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HistoryScreen;