import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { useAppStore } from '../../store';

export default function ChatRoomScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { user } = useAppStore();
  const [message, setMessage] = useState('');
  
  // Mock Data
  const providerName = 'Zahoor Ahmed';
  const [messages, setMessages] = useState([
    { id: '1', senderId: 'provider_1', text: 'Salam! Thank you for the booking.', time: '10:30 AM', read: true },
    { id: '2', senderId: user?.id || 'customer', text: 'Walaikum Assalam. Please let me know when you arrive.', time: '10:32 AM', read: true },
    { id: '3', senderId: 'provider_1', text: 'I am on my way, will be there in 10 mins.', time: '10:45 AM', read: false },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;
    setMessages([...messages, { 
      id: Date.now().toString(), 
      senderId: user?.id || 'customer', 
      text: message, 
      time: 'Now', 
      read: false 
    }]);
    setMessage('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={colors.dark} />
          </TouchableOpacity>
          <View style={styles.avatarPlaceholder} />
          <View>
            <Text style={styles.headerTitle}>{providerName}</Text>
            <Text style={styles.onlineStatus}>Online</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="call" size={22} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="videocam" size={22} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          data={messages}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.chatList}
          renderItem={({ item }) => {
            const isMe = item.senderId === (user?.id || 'customer');
            return (
              <View style={[styles.messageRow, isMe ? styles.messageRowMe : styles.messageRowThem]}>
                <View style={[styles.messageBubble, isMe ? styles.bubbleMe : styles.bubbleThem]}>
                  <Text style={[styles.messageText, isMe ? styles.textMe : styles.textThem]}>{item.text}</Text>
                  <View style={styles.timeRow}>
                    <Text style={[styles.timeText, isMe ? styles.timeMe : styles.timeThem]}>{item.time}</Text>
                    {isMe && (
                      <Ionicons 
                        name={item.read ? 'checkmark-done' : 'checkmark'} 
                        size={14} 
                        color={item.read ? colors.info : colors.bgTertiary} 
                        style={{ marginLeft: 4 }}
                      />
                    )}
                  </View>
                </View>
              </View>
            );
          }}
        />

        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.attachBtn}>
            <Ionicons name="add" size={28} color={colors.primary} />
          </TouchableOpacity>
          <View style={styles.textInputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Type a message..."
              value={message}
              onChangeText={setMessage}
              multiline
            />
            <TouchableOpacity style={styles.translateBtn}>
              <Ionicons name="language" size={20} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
          {message.trim().length > 0 ? (
            <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
              <Ionicons name="send" size={20} color={colors.white} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.micBtn}>
              <Ionicons name="mic" size={24} color={colors.primary} />
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    paddingTop: Platform.OS === 'android' ? 40 : 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    marginRight: 12,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryPale,
    marginRight: 12,
  },
  headerTitle: {
    fontFamily: typo.h3.fontFamily,
    color: colors.textPrimary,
  },
  onlineStatus: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.success,
  },
  headerRight: {
    flexDirection: 'row',
  },
  iconBtn: {
    marginLeft: 16,
  },
  chatList: {
    padding: 16,
  },
  messageRow: {
    marginBottom: 16,
    flexDirection: 'row',
  },
  messageRowMe: {
    justifyContent: 'flex-end',
  },
  messageRowThem: {
    justifyContent: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
  },
  bubbleMe: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  bubbleThem: {
    backgroundColor: colors.white,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  messageText: {
    fontFamily: typo.bodyMD.fontFamily,
    fontSize: 15,
  },
  textMe: {
    color: colors.white,
  },
  textThem: {
    color: colors.textPrimary,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  timeText: {
    fontFamily: typo.labelSM.fontFamily,
    fontSize: 10,
  },
  timeMe: {
    color: 'rgba(255,255,255,0.7)',
  },
  timeThem: {
    color: colors.textMuted,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 24 : 16,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  attachBtn: {
    padding: 8,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    paddingRight: 12,
  },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    maxHeight: 100,
    fontFamily: typo.bodyMD.fontFamily,
    color: colors.textPrimary,
  },
  translateBtn: {
    padding: 10,
    paddingBottom: 12,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  micBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  }
});
