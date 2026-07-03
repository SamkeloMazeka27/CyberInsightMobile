import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/navigation';
import { COLORS, SHADOWS } from '../../utils/theme';

type ProfileScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Profile'>;

type Props = {
  navigation: ProfileScreenNavigationProp;
};

const ProfileScreen = ({ navigation }: Props) => {
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', onPress: () => navigation.replace('Login') },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.profileHeader}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileAvatarText}>SA</Text>
        </View>
        <Text style={styles.profileName}>Security Admin</Text>
        <Text style={styles.profileEmail}>admin@cyberinsight.com</Text>
        <View style={styles.profileBadge}>
          <Text style={styles.profileBadgeText}>Pro Plan</Text>
        </View>
      </View>

      <View style={styles.profileStats}>
        <View style={styles.profileStat}>
          <Text style={styles.profileStatNumber}>12</Text>
          <Text style={styles.profileStatLabel}>Scans</Text>
        </View>
        <View style={styles.profileStatDivider} />
        <View style={styles.profileStat}>
          <Text style={[styles.profileStatNumber, { color: COLORS.error }]}>3</Text>
          <Text style={styles.profileStatLabel}>Issues</Text>
        </View>
        <View style={styles.profileStatDivider} />
        <View style={styles.profileStat}>
          <Text style={[styles.profileStatNumber, { color: COLORS.info }]}>8</Text>
          <Text style={styles.profileStatLabel}>Reports</Text>
        </View>
      </View>

      <View style={styles.profileMenu}>
        <Text style={styles.menuTitle}>Settings</Text>
        
        <TouchableOpacity style={styles.profileMenuItem}>
          <Text style={styles.profileMenuText}>Account Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.profileMenuItem}>
          <Text style={styles.profileMenuText}>Notifications</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.profileMenuItem}>
          <Text style={styles.profileMenuText}>Security Settings</Text>
        </TouchableOpacity>

        <Text style={[styles.menuTitle, { marginTop: 16 }]}>Support</Text>

        <TouchableOpacity style={styles.profileMenuItem}>
          <Text style={styles.profileMenuText}>Help Center</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.profileMenuItem}>
          <Text style={styles.profileMenuText}>Send Feedback</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.profileMenuItem}>
          <Text style={styles.profileMenuText}>About CyberInsight</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.profileMenuItem, styles.profileMenuItemLogout]}
          onPress={handleLogout}
        >
          <Text style={[styles.profileMenuText, styles.profileMenuTextLogout]}>
            Logout
          </Text>
        </TouchableOpacity>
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
  profileHeader: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 24,
  },
  profileAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  profileAvatarText: {
    fontSize: 36,
    color: COLORS.white,
    fontWeight: '600',
  },
  profileName: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 16,
  },
  profileEmail: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  profileBadge: {
    backgroundColor: COLORS.primary + '10',
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 8,
    borderWidth: 1,
    borderColor: COLORS.primary + '30',
  },
  profileBadgeText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '500',
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    ...SHADOWS.small,
  },
  profileStat: {
    alignItems: 'center',
    flex: 1,
  },
  profileStatNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  profileStatLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
  },
  profileStatDivider: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.border,
  },
  profileMenu: {
    gap: 4,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textLight,
    marginBottom: 8,
  },
  profileMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    padding: 16,
    borderRadius: 12,
    marginBottom: 4,
    ...SHADOWS.small,
  },
  profileMenuText: {
    flex: 1,
    color: COLORS.textPrimary,
    fontSize: 16,
  },
  profileMenuItemLogout: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: COLORS.error + '30',
  },
  profileMenuTextLogout: {
    color: COLORS.error,
  },
});

export default ProfileScreen;