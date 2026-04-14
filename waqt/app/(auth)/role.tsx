import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { useAppStore } from '../../store';

export default function RoleSelectionScreen() {
  const router = useRouter();
  const { setUser, user } = useAppStore();

  const handleSelectRole = (role: 'CUSTOMER' | 'PROVIDER') => {
    // We already have a mocked logged in user if they came from OTP,
    // so we just update the role.
    if (user) {
      setUser({ ...user, role });
    }
    
    if (role === 'PROVIDER') {
      router.push('/(auth)/provider-wizard' as any);
    } else {
      router.push('/(auth)/profile-setup' as any);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>I am a...</Text>

      <TouchableOpacity style={styles.card} onPress={() => handleSelectRole('CUSTOMER')}>
        <View style={styles.iconContainer}>
          <Ionicons name="person" size={32} color={colors.gold} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.cardTitle}>Customer / Tourist</Text>
          <Text style={styles.cardSub}>I need services</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => handleSelectRole('PROVIDER')}>
        <View style={styles.iconContainer}>
          <Ionicons name="briefcase" size={32} color={colors.gold} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.cardTitle}>Service Provider</Text>
          <Text style={styles.cardSub}>I offer services</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontFamily: typo.h1.fontFamily,
    fontSize: 28,
    color: colors.textPrimary,
    marginBottom: 32,
    textAlign: 'center',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    alignItems: 'center',
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  textContainer: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: typo.h2.fontFamily,
    color: colors.textPrimary,
  },
  cardSub: {
    fontFamily: typo.bodyMD.fontFamily,
    color: colors.textSecondary,
    marginTop: 4,
  }
});
