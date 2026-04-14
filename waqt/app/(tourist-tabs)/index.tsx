import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ImageBackground } from 'react-native';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function TouristHomeScreen() {
  const experiences = [
    { title: 'Dal Lake Shikara', price: '₹500/hr', icon: 'boat' },
    { title: 'Gulmarg Ski Guide', price: '₹2,000/day', icon: 'snow' },
    { title: 'Authentic Wazwan', price: '₹800/person', icon: 'restaurant' },
    { title: 'Heritage Walk', price: '₹600/person', icon: 'walk' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
      {/* Hero */}
      <View style={styles.hero}>
        <LinearGradient colors={colors.gradientDal} style={StyleSheet.absoluteFillObject} />
        
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.heroSub}>Jammu & Kashmir</Text>
            <Text style={styles.heroTitle}>Welcome to Paradise 🏔️</Text>
          </View>
          <TouchableOpacity style={styles.sosBtn}>
            <Ionicons name="warning" size={24} color={colors.white} />
          </TouchableOpacity>
        </View>

        {/* Translator Card */}
        <View style={styles.translateCard}>
          <Text style={styles.translateLabel}>Quick Translator</Text>
          <View style={styles.translateInputGroup}>
            <Text style={styles.translatePlaceholder}>Type in English...</Text>
            <Ionicons name="arrow-forward" size={20} color={colors.primary} />
            <Text style={styles.translatePlaceholderUrdu}>کشمیر</Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Featured Experiences</Text>
      
      <View style={styles.experienceGrid}>
        {experiences.map((exp, index) => (
          <TouchableOpacity key={index} style={styles.expCard}>
            <View style={styles.expIconBg}>
              <Ionicons name={exp.icon as any} size={28} color={colors.primary} />
            </View>
            <Text style={styles.expTitle}>{exp.title}</Text>
            <Text style={styles.expPrice}>{exp.price}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.emergencyCard}>
        <Text style={styles.emergencyTitle}>Local Helplines</Text>
        <View style={styles.emergencyRow}>
          <View style={styles.emergencyItem}>
            <Ionicons name="shield-checkmark" size={24} color={colors.error} />
            <Text style={styles.emergencyText}>Police 100</Text>
          </View>
          <View style={styles.emergencyItem}>
            <Ionicons name="medkit" size={24} color={colors.error} />
            <Text style={styles.emergencyText}>Ambulance 102</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  hero: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 40,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 32,
  },
  heroSub: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.gold,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  heroTitle: {
    fontFamily: typo.displayMD.fontFamily,
    color: colors.white,
    fontSize: 28,
    marginTop: 8,
  },
  sosBtn: {
    backgroundColor: colors.error,
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  translateCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  translateLabel: {
    fontFamily: typo.h4.fontFamily,
    color: colors.textPrimary,
    marginBottom: 12,
  },
  translateInputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.bgTertiary,
    padding: 16,
    borderRadius: 12,
  },
  translatePlaceholder: {
    fontFamily: typo.bodyMD.fontFamily,
    color: colors.textMuted,
    flex: 1,
  },
  translatePlaceholderUrdu: {
    fontFamily: typo.urdu.fontFamily,
    color: colors.primary,
    flex: 1,
    textAlign: 'right',
  },
  sectionTitle: {
    fontFamily: typo.h2.fontFamily,
    color: colors.textPrimary,
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  experienceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
  },
  expCard: {
    width: '45%',
    backgroundColor: colors.surface,
    marginHorizontal: '2.5%',
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    alignItems: 'center',
  },
  expIconBg: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primaryPale,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  expTitle: {
    fontFamily: typo.h4.fontFamily,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  expPrice: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.gold,
    marginTop: 4,
  },
  emergencyCard: {
    marginHorizontal: 24,
    marginTop: 16,
    padding: 20,
    backgroundColor: '#FFEFEF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FFCDCD',
  },
  emergencyTitle: {
    fontFamily: typo.h3.fontFamily,
    color: colors.error,
    marginBottom: 16,
  },
  emergencyRow: {
    flexDirection: 'row',
  },
  emergencyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  emergencyText: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.dark,
    marginLeft: 8,
  }
});
