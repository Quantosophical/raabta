import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Mock Category Info
  const category = {
    name: 'Home Repair',
    icon: 'hammer',
    gradient: colors.gradientDal,
    providerCount: 47,
  };

  const providers = [
    { id: '1', name: 'Zahoor Ahmed', service: 'Master Plumber', rating: 4.8, jobs: 342, rate: '₹300/hr' },
    { id: '2', name: 'Farooq Electrician', service: 'Electrician', rating: 4.9, jobs: 85, rate: '₹400/hr' }
  ];

  return (
    <View style={styles.container}>
      {/* Hero Banner */}
      <LinearGradient colors={category.gradient} style={styles.hero}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
            <Ionicons name="arrow-back" size={24} color={colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="search" size={24} color={colors.white} />
          </TouchableOpacity>
        </View>

        <View style={styles.heroContent}>
          <Ionicons name={category.icon as any} size={64} color={colors.white} style={{ opacity: 0.8 }} />
          <Text style={styles.heroTitle}>{category.name}</Text>
          <Text style={styles.heroSub}>{category.providerCount} providers available</Text>
        </View>
      </LinearGradient>

      {/* Sub Category Chips */}
      <View style={styles.chipScroll}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['All', 'Plumbing', 'Electrical', 'Carpentry', 'Painting'].map((sub, idx) => (
            <TouchableOpacity key={sub} style={[styles.chip, idx === 0 && styles.chipActive]}>
              <Text style={[styles.chipText, idx === 0 && styles.chipTextActive]}>{sub}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Provider List */}
      <FlatList
        data={providers}
        keyExtractor={p => p.id}
        contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.providerCard}
            onPress={() => router.push(`/provider/${item.id}` as any)}
          >
            <View style={styles.cardHeader}>
              <View style={styles.avatar} />
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.service}>{item.service}</Text>
              </View>
              <View style={styles.rateCol}>
                <Text style={styles.rate}>{item.rate}</Text>
              </View>
            </View>

            <View style={styles.cardFooter}>
              <View style={styles.stat}>
                <Ionicons name="star" color={colors.gold} size={14} />
                <Text style={styles.statText}>{item.rating}</Text>
              </View>
              <View style={styles.stat}>
                <Ionicons name="briefcase-outline" color={colors.textSecondary} size={14} />
                <Text style={styles.statText}>{item.jobs} jobs</Text>
              </View>
            </View>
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
  hero: {
    height: 250,
    paddingTop: 50,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconBtn: {
    padding: 8,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 20,
  },
  heroContent: {
    alignItems: 'center',
    marginTop: 20,
  },
  heroTitle: {
    fontFamily: typo.displayMD.fontFamily,
    fontSize: 32,
    color: colors.white,
    marginTop: 8,
  },
  heroSub: {
    fontFamily: typo.bodyMD.fontFamily,
    color: 'rgba(255,255,255,0.8)',
  },
  chipScroll: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
    marginHorizontal: 4,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.white,
  },
  providerCard: {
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
    alignItems: 'center',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    paddingBottom: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryPale,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontFamily: typo.h3.fontFamily,
    color: colors.textPrimary,
  },
  service: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textSecondary,
  },
  rateCol: {
    alignItems: 'flex-end',
  },
  rate: {
    fontFamily: typo.labelLG.fontFamily,
    color: colors.primary,
  },
  cardFooter: {
    flexDirection: 'row',
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  statText: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textSecondary,
    marginLeft: 4,
  }
});
