import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../constants/Colors';
import { typography as typo } from '../constants/Typography';
import { Ionicons } from '@expo/vector-icons';

const mockNotifications = [
  { id: '1', type: 'BOOKING_CONFIRMED', title: 'Booking Confirmed! 🎉', body: 'Zahoor Ahmed will arrive at 2:00 PM today.', time: '2 min ago', read: false },
  { id: '2', type: 'PROVIDER_EN_ROUTE', title: 'Provider is on the way', body: 'Track Gulzar Bhat live on the map.', time: 'Yesterday', read: true },
  { id: '3', type: 'PROMO', title: 'Waqt Premium', body: 'Get 50% off platform fees with Waqt Premium.', time: 'Monday', read: true },
];

export default function NotificationsScreen() {
  const router = useRouter();

  const getIcon = (type: string) => {
    switch (type) {
      case 'BOOKING_CONFIRMED': return { name: 'checkmark-circle', color: colors.success };
      case 'PROVIDER_EN_ROUTE': return { name: 'navigate', color: colors.info };
      case 'JOB_COMPLETED': return { name: 'star', color: colors.gold };
      case 'NEW_MESSAGE': return { name: 'chatbubble', color: '#9C27B0' };
      case 'PAYMENT': return { name: 'cash', color: colors.success };
      case 'PROMO': return { name: 'megaphone', color: colors.warning };
      default: return { name: 'information-circle', color: colors.textMuted };
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={{ paddingRight: 16 }}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      <FlatList
        data={mockNotifications}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 24 }}
        renderItem={({ item }) => {
          const iconRef = getIcon(item.type);
          return (
            <TouchableOpacity style={[styles.notificationCard, !item.read && styles.unreadCard]}>
              <View style={[styles.iconContainer, { backgroundColor: iconRef.color + '20' }]}>
                <Ionicons name={iconRef.name as any} size={24} color={iconRef.color} />
              </View>
              <View style={styles.content}>
                <Text style={[styles.title, !item.read && styles.titleUnread]}>{item.title}</Text>
                <Text style={styles.body}>{item.body}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
              {!item.read && <View style={styles.unreadDot} />}
            </TouchableOpacity>
          );
        }}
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  headerTitle: {
    fontFamily: typo.h2.fontFamily,
    color: colors.textPrimary,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  unreadCard: {
    // maybe subtle background for unread
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  title: {
    fontFamily: typo.h3.fontFamily,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  titleUnread: {
    fontFamily: typo.h2.fontFamily,
  },
  body: {
    fontFamily: typo.bodyMD.fontFamily,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  time: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textMuted,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
    marginTop: 6,
  }
});
