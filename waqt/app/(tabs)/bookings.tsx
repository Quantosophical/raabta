import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

type TabType = 'ACTIVE' | 'UPCOMING' | 'COMPLETED' | 'CANCELLED';

const mockBookings = [
  { id: '1', providerName: 'Zahoor Ahmed', service: 'Master Plumber', date: 'Today, 2:00 PM', status: 'IN_PROGRESS', price: '₹500', tab: 'ACTIVE' },
  { id: '2', providerName: 'Farooq Electrician', service: 'House Wiring', date: 'Tomorrow, 10:00 AM', status: 'ACCEPTED', price: '₹1200', tab: 'UPCOMING' },
  { id: '3', providerName: 'Gulzar Bhat', service: 'Furniture Polish', date: 'Last Monday', status: 'COMPLETED', price: '₹4500', tab: 'COMPLETED' }
];

export default function BookingsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('ACTIVE');
  
  const tabs: { label: string; value: TabType }[] = [
    { label: 'Active', value: 'ACTIVE' },
    { label: 'Upcoming', value: 'UPCOMING' },
    { label: 'Completed', value: 'COMPLETED' },
    { label: 'Cancelled', value: 'CANCELLED' }
  ];

  const filteredBookings = mockBookings.filter(b => b.tab === activeTab);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Bookings</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={tabs}
          keyExtractor={item => item.value}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={[styles.tabBtn, activeTab === item.value && styles.tabBtnActive]}
              onPress={() => setActiveTab(item.value)}
            >
              <Text style={[styles.tabText, activeTab === item.value && styles.tabTextActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Booking List */}
      <FlatList
        data={filteredBookings}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="calendar-outline" size={64} color={colors.border} />
            <Text style={styles.emptyText}>No {activeTab.toLowerCase()} bookings found</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.bookingCard}>
            <View style={styles.cardHeader}>
              <View style={styles.providerInfo}>
                <View style={styles.avatarMini} />
                <View>
                  <Text style={styles.providerName}>{item.providerName}</Text>
                  <Text style={styles.serviceName}>{item.service}</Text>
                </View>
              </View>
              <Text style={styles.price}>{item.price}</Text>
            </View>
            <View style={styles.cardBody}>
              <View style={styles.detailRow}>
                <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
                <Text style={styles.detailText}>{item.date}</Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{item.status.replace('_', ' ')}</Text>
              </View>
            </View>
            
            {/* Actions based on tab */}
            {activeTab === 'ACTIVE' && (
              <View style={styles.actionsRow}>
                <TouchableOpacity style={styles.actionBtnOutline} onPress={() => router.push('/(tabs)/chat')}>
                  <Text style={styles.actionBtnTextOutline}>Chat</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtnPrimary}>
                  <Text style={styles.actionBtnTextPrimary}>Track Location</Text>
                </TouchableOpacity>
              </View>
            )}
            
            {activeTab === 'COMPLETED' && (
              <View style={styles.actionsRow}>
                <TouchableOpacity style={styles.actionBtnPrimary} style={{ flex: 1, backgroundColor: colors.gold, padding: 12, borderRadius: 8, alignItems: 'center' }}>
                  <Text style={{ fontFamily: typo.labelMD.fontFamily, color: colors.dark }}>Rate Service</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      />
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
  tabsContainer: {
    backgroundColor: colors.surface,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  tabBtn: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginHorizontal: 8,
    borderRadius: 20,
    backgroundColor: colors.bgTertiary,
  },
  tabBtnActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.white,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 64,
  },
  emptyText: {
    fontFamily: typo.bodyMD.fontFamily,
    color: colors.textMuted,
    marginTop: 16,
  },
  bookingCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  providerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarMini: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryPale,
    marginRight: 12,
  },
  providerName: {
    fontFamily: typo.h3.fontFamily,
    color: colors.textPrimary,
  },
  serviceName: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textSecondary,
    marginTop: 2,
  },
  price: {
    fontFamily: typo.labelLG.fontFamily,
    color: colors.primary,
  },
  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontFamily: typo.bodySM.fontFamily,
    color: colors.textSecondary,
    marginLeft: 6,
  },
  statusBadge: {
    backgroundColor: colors.primaryPale,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.primary,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionBtnOutline: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginRight: 8,
  },
  actionBtnTextOutline: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.primary,
  },
  actionBtnPrimary: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginLeft: 8,
  },
  actionBtnTextPrimary: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.white,
  }
});
