import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '../store';
import { colors, typography } from '../constants/Colors'; 
// Because we have Typography separated, we should import correctly. Wait, I will just use standard styles.
import { typography as typo } from '../constants/Typography';

export default function SplashScreen() {
  const router = useRouter();
  const { user } = useAppStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Mock navigation logic based on user
      if (user) {
        router.replace('/(tabs)');
      } else {
        router.replace('/onboarding');
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [user, router]);

  return (
    <View style={styles.container}>
      {/* Mock Chinar Background & Decorative Elements */}
      <Text style={styles.urduText}>وقت</Text>
      <Text style={styles.englishText}>Waqt</Text>
      <Text style={styles.subText}>Kashmir's Service Platform</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  urduText: {
    fontFamily: typo.urdu.fontFamily,
    fontSize: 64,
    color: colors.gold,
    marginBottom: 8,
  },
  englishText: {
    fontFamily: typo.displayMD.fontFamily,
    fontSize: 28,
    color: colors.white,
    letterSpacing: 3,
  },
  subText: {
    fontFamily: typo.bodyMD.fontFamily,
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 8,
  }
});
