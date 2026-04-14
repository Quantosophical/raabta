import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../constants/Colors';
import { typography as typo } from '../constants/Typography';

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Your City, At Your Service</Text>
        <Text style={styles.body}>Book trusted professionals in minutes. From plumbers to guides, we've got Kashmir covered.</Text>
        
        <TouchableOpacity 
          style={styles.button}
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    width: '100%',
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  title: {
    fontFamily: typo.displayMD.fontFamily,
    fontSize: typo.h2.fontSize,
    color: colors.primary,
    marginBottom: 16,
    textAlign: 'center',
  },
  body: {
    fontFamily: typo.bodyLG.fontFamily,
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: typo.labelLG.fontFamily,
    color: colors.white,
    fontSize: 16,
  }
});
