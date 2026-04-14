import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { useAppStore } from '../../store';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProfileScreen() {
  const { user, logout } = useAppStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/login');
  };

  const menuItems = [
    { icon: 'calendar-outline', label: 'My Bookings', route: '/(tabs)/bookings' },
    { icon: 'heart-outline', label: 'Saved Providers', route: null },
    { icon: 'card-outline', label: 'Payment Methods', route: null },
    { icon: 'location-outline', label: 'Saved Addresses', route: null },
    { icon: 'language-outline', label: 'Language Settings', route: null },
    { icon: 'notifications-outline', label: 'Notification Preferences', route: null },
    { icon: 'shield-checkmark-outline', label: 'Privacy & Security', route: null },
    { icon: 'help-circle-outline', label: 'Help & Support', route: null },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarInitials}>{user?.name?.[0] || 'U'}</Text>
            </View>
            <TouchableOpacity style={styles.editBtn}>
              <Ionicons name="pencil" size={16} color={colors.white} />
            </TouchableOpacity>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{user?.name || 'User'}</Text>
            <Text style={styles.memberSince}>Member since 2026</Text>
            <View style={styles.badgeRow}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>12 Bookings</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Premium Section */}
        <LinearGradient colors={colors.gradientSaffron} start={{x: 0, y: 0}} end={{x: 1, y: 1}} style={styles.premiumCard}>
          <View style={styles.premiumHeader}>
            <Ionicons name="diamond" size={24} color={colors.dark} />
            <Text style={styles.premiumTitle}>Waqt Pro</Text>
          </View>
          <Text style={styles.premiumPrice}>₹199<Text style={styles.premiumMonth}>/month</Text></Text>
          <View style={styles.premiumBenefits}>
            <View style={styles.benefitRow}>
              <Ionicons name="checkmark-circle" size={16} color={colors.dark} />
              <Text style={styles.benefitText}>Priority booking</Text>
            </View>
            <View style={styles.benefitRow}>
              <Ionicons name="checkmark-circle" size={16} color={colors.dark} />
              <Text style={styles.benefitText}>No platform service fee</Text>
            </View>
            <View style={styles.benefitRow}>
              <Ionicons name="checkmark-circle" size={16} color={colors.dark} />
              <Text style={styles.benefitText}>Dedicated support</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.premiumBtn}>
            <Text style={styles.premiumBtnText}>Subscribe Now</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.menuRow}
              onPress={() => item.route ? router.push(item.route as any) : null}
            >
              <View style={styles.menuIconBg}>
                <Ionicons name={item.icon as any} size={20} color={colors.primary} />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={20} color={colors.border} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 16,
    backgroundColor: colors.surface,
  },
  headerTitle: {
    fontFamily: typo.h2.fontFamily,
    color: colors.primary,
  },
  profileCard: {
    flexDirection: 'row',
    padding: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 20,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontFamily: typo.h1.fontFamily,
    color: colors.white,
    fontSize: 32,
  },
  editBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: colors.gold,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    fontFamily: typo.displayMD.fontFamily,
    fontSize: 24,
    color: colors.textPrimary,
  },
  memberSince: {
    fontFamily: typo.bodySM.fontFamily,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  badgeRow: {
    flexDirection: 'row',
  },
  badge: {
    backgroundColor: colors.bgTertiary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textSecondary,
  },
  premiumCard: {
    margin: 24,
    padding: 24,
    borderRadius: 16,
    shadowColor: colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  premiumHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  premiumTitle: {
    fontFamily: typo.h2.fontFamily,
    color: colors.dark,
    marginLeft: 8,
  },
  premiumPrice: {
    fontFamily: typo.h1.fontFamily,
    fontSize: 32,
    color: colors.dark,
    marginBottom: 16,
  },
  premiumMonth: {
    fontSize: 16,
    fontFamily: typo.bodyMD.fontFamily,
    color: 'rgba(0,0,0,0.6)',
  },
  premiumBenefits: {
    marginBottom: 20,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  benefitText: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.dark,
    marginLeft: 8,
  },
  premiumBtn: {
    backgroundColor: colors.dark,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  premiumBtnText: {
    fontFamily: typo.labelLG.fontFamily,
    color: colors.goldLight,
  },
  menuSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  menuIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryPale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuLabel: {
    flex: 1,
    fontFamily: typo.labelMD.fontFamily,
    color: colors.textPrimary,
  },
  logoutBtn: {
    marginHorizontal: 24,
    marginBottom: 40,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.error,
  },
  logoutText: {
    fontFamily: typo.labelLG.fontFamily,
    color: colors.error,
  }
});
