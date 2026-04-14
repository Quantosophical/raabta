import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const mockChats = [
  { id: '1', name: 'Zahoor Ahmed', service: 'Master Plumber', lastMessage: 'I am on my way, will be there in 10 mins.', time: '10:45 AM', unread: 2 },
  { id: '2', name: 'Farooq Electrician', service: 'Electrician', lastMessage: 'Thank you for booking.', time: 'Yesterday', unread: 0 },
  { id: '3', name: 'Gulzar Bhat', service: 'Carpenter', lastMessage: 'Yes, I can fix that door frame.', time: 'Monday', unread: 0 }
];

export default function ChatScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity>
          <Ionicons name="search" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={mockChats}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.chatRow}
            // In a real app this would route to a specific chat room like /chat/room/[id]
            onPress={() => router.push(`/chat` as any)}
          >
            <View style={styles.avatarContainer}>
              <View style={styles.avatarPlaceholder} />
              {item.unread > 0 && <View style={styles.onlineBadge} />}
            </View>
            
            <View style={styles.chatContent}>
              <View style={styles.chatHeader}>
                <Text style={[styles.name, item.unread > 0 && styles.nameUnread]}>{item.name}</Text>
                <Text style={[styles.time, item.unread > 0 && styles.timeUnread]}>{item.time}</Text>
              </View>
              <Text style={styles.serviceText}>{item.service}</Text>
              <View style={styles.lastMessageRow}>
                <Ionicons 
                  name={item.unread === 0 ? "checkmark-done" : "checkmark"} 
                  size={16} 
                  color={item.unread === 0 ? colors.info : colors.textMuted} 
                />
                <Text 
                  style={[styles.messageText, item.unread > 0 && styles.messageTextUnread]}
                  numberOfLines={1}
                >
                  {item.lastMessage}
                </Text>
              </View>
            </View>
            
            {item.unread > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{item.unread}</Text>
              </View>
            )}
          </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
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
    color: colors.primary,
  },
  chatRow: {
    flexDirection: 'row',
    padding: 16,
    marginHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  avatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primaryPale,
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    backgroundColor: colors.success,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.white,
  },
  chatContent: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  name: {
    fontFamily: typo.h3.fontFamily,
    color: colors.textPrimary,
  },
  nameUnread: {
    fontFamily: typo.h2.fontFamily, // Make bolder if unread
  },
  serviceText: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.primaryLight,
    marginBottom: 4,
  },
  time: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textMuted,
  },
  timeUnread: {
    color: colors.primary,
    fontFamily: typo.labelMD.fontFamily,
  },
  lastMessageRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  messageText: {
    fontFamily: typo.bodySM.fontFamily,
    color: colors.textSecondary,
    marginLeft: 4,
    flex: 1,
  },
  messageTextUnread: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.textPrimary,
  },
  unreadBadge: {
    backgroundColor: colors.primary,
    minWidth: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    paddingHorizontal: 6,
  },
  unreadText: {
    color: colors.white,
    fontFamily: typo.labelSM.fontFamily,
  }
});
