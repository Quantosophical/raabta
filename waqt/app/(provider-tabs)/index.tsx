import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useAppStore } from '../../store';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ProviderDashboardScreen() {
  const { user } = useAppStore();
  const router = useRouter();
  const [isOnline, setIsOnline] = useState(true);
  const [hasIncoming, setHasIncoming] = useState(true); // mock a request

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, !isOnline && styles.headerOffline]}>
        <View>
          <Text style={styles.greeting}>Good morning, {user?.name} 👋</Text>
          <Text style={styles.urduGreeting}>صبح بخیر</Text>
        </View>
        <View style={styles.onlineToggle}>
          <Text style={[styles.toggleText, isOnline ? styles.toggleOnline : styles.toggleOffline]}>
            {isOnline ? 'ONLINE' : 'OFFLINE'}
          </Text>
          <Switch 
            value={isOnline} 
            onValueChange={setIsOnline} 
            trackColor={{ false: colors.textMuted, true: colors.success }}
            thumbColor={colors.white}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 100 }}>
        {/* Incoming Request Overlay Mock */}
        {hasIncoming && isOnline && (
          <View style={styles.incomingCard}>
            <View style={styles.incomingHeader}>
              <View style={styles.pingIndicator} />
              <Text style={styles.incomingTitle}>New Request!</Text>
              <Text style={styles.timer}>59s</Text>
            </View>
            <View style={styles.incomingDetails}>
              <View style={styles.customerAvatar} />
              <View style={{ flex: 1 }}>
                <Text style={styles.serviceReq}>Pipe Repair</Text>
                <Text style={styles.customerName}>Aadil Bhat • 1.2 km</Text>
              </View>
              <Text style={styles.estimatedPrice}>₹500</Text>
            </View>
            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.declineBtn} onPress={() => setHasIncoming(false)}>
                <Text style={styles.declineText}>DECLINE</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.acceptBtn} onPress={() => router.push('/track/mock_id' as any)}>
                <Text style={styles.acceptText}>ACCEPT</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Today's Stats */}
        <Text style={styles.sectionTitle}>Today's Overview</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>3</Text>
            <Text style={styles.statLabel}>Jobs Done</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>₹1,450</Text>
            <Text style={styles.statLabel}>Earned</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>4.9</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>98%</Text>
            <Text style={styles.statLabel}>Response</Text>
          </View>
        </View>

        {/* Active Job Card */}
        <Text style={styles.sectionTitle}>Active Job</Text>
        <View style={styles.activeJob}>
          <View style={styles.activeHeader}>
            <Text style={styles.activeCustomer}>Faizan Ahanger</Text>
            <TouchableOpacity style={styles.navigateBtn}>
              <Ionicons name="navigate" size={16} color={colors.white} />
              <Text style={styles.navigateText}>Navigate</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.activeAddress}>Dalgate, Boulevard Road</Text>
          <View style={styles.activeActions}>
            <TouchableOpacity style={styles.chatIconBtn}>
              <Ionicons name="chatbubble" size={20} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.arriveBtn}>
              <Text style={styles.arriveText}>I've Arrived</Text>
            </TouchableOpacity>
          </View>
        </View>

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
    paddingBottom: 24,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerOffline: {
    backgroundColor: colors.warning,
  },
  greeting: {
    fontFamily: typo.h2.fontFamily,
    color: colors.white,
  },
  urduGreeting: {
    fontFamily: typo.urdu.fontFamily,
    color: colors.gold,
    fontSize: 18,
    marginTop: -4,
  },
  onlineToggle: {
    alignItems: 'center',
  },
  toggleText: {
    fontFamily: typo.labelMD.fontFamily,
    marginBottom: 4,
  },
  toggleOnline: {
    color: colors.success,
  },
  toggleOffline: {
    color: colors.white,
  },
  incomingCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: colors.gold,
    shadowColor: colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  incomingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  pingIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.error,
    marginRight: 8,
  },
  incomingTitle: {
    fontFamily: typo.h2.fontFamily,
    color: colors.textPrimary,
    flex: 1,
  },
  timer: {
    fontFamily: typo.labelLG.fontFamily,
    color: colors.error,
  },
  incomingDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  customerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.bgTertiary,
    marginRight: 12,
  },
  serviceReq: {
    fontFamily: typo.h3.fontFamily,
    color: colors.textPrimary,
  },
  customerName: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.textSecondary,
  },
  estimatedPrice: {
    fontFamily: typo.h2.fontFamily,
    color: colors.primary,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  declineBtn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colors.bgTertiary,
    marginRight: 8,
  },
  declineText: {
    fontFamily: typo.labelLG.fontFamily,
    color: colors.error,
  },
  acceptBtn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colors.success,
    marginLeft: 8,
  },
  acceptText: {
    fontFamily: typo.labelLG.fontFamily,
    color: colors.white,
  },
  sectionTitle: {
    fontFamily: typo.h3.fontFamily,
    color: colors.textPrimary,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statBox: {
    width: '48%',
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  statNum: {
    fontFamily: typo.h2.fontFamily,
    color: colors.primary,
  },
  statLabel: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.textSecondary,
    marginTop: 4,
  },
  activeJob: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  activeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  activeCustomer: {
    fontFamily: typo.h3.fontFamily,
    color: colors.textPrimary,
  },
  navigateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.info,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  navigateText: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.white,
    marginLeft: 4,
  },
  activeAddress: {
    fontFamily: typo.bodyMD.fontFamily,
    color: colors.textSecondary,
    marginBottom: 20,
  },
  activeActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chatIconBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryPale,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  arriveBtn: {
    flex: 1,
    backgroundColor: colors.primary,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arriveText: {
    fontFamily: typo.labelLG.fontFamily,
    color: colors.white,
  }
});
