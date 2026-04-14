import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/Colors';
import { typography as typo } from '../constants/Typography';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function AiChatScreen() {
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', role: 'ai', text: 'Salam! I am Waqt AI. I understand Kashmiri, Urdu, and English.\n\nFrom fixing a broken pipe to finding a local guide, how can I help you today?' },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;
    
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', text: message }]);
    
    // Simulate AI typing delay
    setMessages(prev => [...prev, { id: 'typing', role: 'ai', text: '...' }]);
    
    setTimeout(() => {
      setMessages(prev => {
        const newArr = prev.filter(m => m.id !== 'typing');
        return [...newArr, { 
          id: Date.now().toString() + 'ai', 
          role: 'ai', 
          text: `I can help you with that! Based on your request, I found some excellent professionals nearby.\n\nWould you like me to book them for you?` 
        }];
      });
    }, 1500);

    setMessage('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={colors.white} />
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Ionicons name="sparkles" size={20} color={colors.gold} />
            <Text style={styles.headerTitle}>Waqt AI</Text>
          </View>
        </View>

        {/* Chat List */}
        <FlatList
          data={messages}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.chatList}
          renderItem={({ item }) => (
            <View style={[
              styles.messageBubble, 
              item.role === 'user' ? styles.userMessage : styles.aiMessage
            ]}>
              {item.role === 'ai' && (
                <View style={styles.aiAvatar}>
                  <Text style={styles.wawText}>و</Text>
                </View>
              )}
              <View style={[
                styles.messageContent,
                item.role === 'user' ? styles.userContent : styles.aiContent
              ]}>
                <Text style={[
                  styles.messageText,
                  item.role === 'user' ? styles.userText : styles.aiText
                ]}>{item.text}</Text>
              </View>
            </View>
          )}
        />

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Describe what you need..."
            placeholderTextColor={colors.textMuted}
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <TouchableOpacity 
            style={[styles.sendBtn, !message.trim() && { backgroundColor: colors.bgTertiary }]}
            onPress={handleSend}
            disabled={!message.trim()}
          >
            <Ionicons name="send" size={20} color={message.trim() ? colors.white : colors.textMuted} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.dark,
  },
  container: {
    flex: 1,
    backgroundColor: colors.dark,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  backBtn: {
    padding: 8,
  },
  headerTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 40, // offset back button
  },
  headerTitle: {
    fontFamily: typo.h2.fontFamily,
    color: colors.white,
    marginLeft: 8,
    letterSpacing: 1,
  },
  chatList: {
    padding: 16,
  },
  messageBubble: {
    flexDirection: 'row',
    marginBottom: 24,
    alignItems: 'flex-end',
  },
  userMessage: {
    justifyContent: 'flex-end',
  },
  aiMessage: {
    justifyContent: 'flex-start',
  },
  aiAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.dark,
    borderWidth: 1,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  wawText: {
    color: colors.gold,
    fontFamily: typo.urdu.fontFamily,
    fontSize: 18,
    marginTop: -4,
  },
  messageContent: {
    maxWidth: '80%',
    padding: 16,
    borderRadius: 20,
  },
  userContent: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  aiContent: {
    backgroundColor: colors.charcoal,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  messageText: {
    fontFamily: typo.bodyLG.fontFamily,
    fontSize: 16,
    lineHeight: 24,
  },
  userText: {
    color: colors.white,
  },
  aiText: {
    color: '#E2E8F0',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 24 : 16,
    backgroundColor: colors.charcoal,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: colors.dark,
    color: colors.white,
    fontFamily: typo.bodyMD.fontFamily,
    fontSize: 16,
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 14,
    maxHeight: 120,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  sendBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  }
});
