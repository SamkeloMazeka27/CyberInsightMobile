import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../../utils/theme';

const HistoryScreen = () => {
  const history = [
    { id: 1, url: 'example.com', date: 'Jan 15, 2024', score: 78 },
    { id: 2, url: 'test-site.org', date: 'Jan 14, 2024', score: 45 },
    { id: 3, url: 'secure-app.io', date: 'Jan 12, 2024', score: 92 },
    { id: 4, url: 'mywebsite.com', date: 'Jan 10, 2024', score: 67 },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return COLORS.success;
    if (score >= 60) return COLORS.warning;
    return COLORS.error;
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Scan History</Text>
        <Text style={styles.subtitle}>View all your past security scans</Text>
      </View>

      {history.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.historyItem}
          activeOpacity={0.7}
          onPress={() => Alert.alert('Scan Details', `Detailed report for ${item.url}`)}
        >
          <View style={styles.historyItemLeft}>
            <View style={[styles.historyItemIcon, { backgroundColor: getScoreColor(item.score) + '20' }]}>
              <Icon name="public" size={20} color={getScoreColor(item.score)} />
            </View>
            <View style={styles.historyItemInfo}>
              <Text style={styles.historyItemUrl}>{item.url}</Text>
              <Text style={styles.historyItemDate}>{item.date}</Text>
            </View>
          </View>
          <View style={styles.historyItemRight}>
            <Text style={[styles.historyItemScore, { color: getScoreColor(item.score) }]}>
              {item.score}%
            </Text>
          </View>
        </TouchableOpacity>
      ))}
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
    marginLeft: 0,
  },
  historyItemUrl: {
    color: COLORS.textPrimary,
    fontSize: 16,
    fontWeight: '500',
  },
  historyItemDate: {
    color: COLORS.textLight,
    fontSize: 12,
    marginTop: 2,
  },
  historyItemRight: {
    alignItems: 'flex-end',
  },
  historyItemScore: {
    fontWeight: '700',
    fontSize: 18,
  },
});

export default HistoryScreen;