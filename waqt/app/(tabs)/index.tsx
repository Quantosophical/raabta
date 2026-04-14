import { ScrollView, View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { useAppStore } from '../../store';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const categories = [
  { id: 1, name: 'Home Repair', icon: 'hammer', gradient: colors.gradientDal },
  { id: 2, name: 'Wellness', icon: 'fitness', gradient: ['#B39DDB', '#7E57C2'] },
  { id: 3, name: 'Guides', icon: 'map', gradient: ['#80CBC4', '#009688'] },
  { id: 4, name: 'Tutors', icon: 'book', gradient: ['#FFCC80', '#FF9800'] },
  { id: 5, name: 'Beauty', icon: 'cut', gradient: ['#F48FB1', '#E91E63'] },
  { id: 6, name: 'Healthcare', icon: 'medkit', gradient: ['#A5D6A7', '#4CAF50'] },
];

export default function HomeScreen() {
  const { user } = useAppStore();
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
      {/* Header Section */}
      <LinearGradient colors={colors.gradientHero} style={styles.header}>
        <View style={styles.topRow}>
          <View style={styles.locationContainer}>
            <Ionicons name="location" size={16} color={colors.gold} />
            <Text style={styles.locationText}>Srinagar, Kashmir</Text>
            <Ionicons name="chevron-down" size={16} color={colors.white} />
          </View>
          <View style={styles.headerIcons}>
            <TouchableOpacity onPress={() => router.push('/notifications' as any)}>
              <Ionicons name="notifications-outline" size={24} color={colors.white} style={{ marginRight: 16 }} />
            </TouchableOpacity>
            <View style={styles.avatarPlaceholder}>
              <Text style={{color: colors.white}}>{user?.name?.[0] || 'A'}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.greeting}>Good Morning, {user?.name || 'Aadil'} ☀️</Text>
        <Text style={styles.subtitle}>What do you need today?</Text>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={colors.primary} />
          <Text style={styles.searchText}>Search plumbers, guides, tutors...</Text>
        </View>
      </LinearGradient>

      {/* AI Assistant Hero Card */}
      <View style={styles.aiCardContainer}>
        <LinearGradient colors={colors.gradientSaffron} start={{x: 0, y: 0}} end={{x: 1, y: 1}} style={styles.aiCard}>
          <View style={styles.aiCardContent}>
            <Ionicons name="sparkles" size={24} color={colors.dark} />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={styles.aiTitle}>Ask Waqt AI</Text>
              <Text style={styles.aiSub}>Describe what you need in Kashmiri, Urdu, or English</Text>
            </View>
            <Ionicons name="arrow-forward" size={24} color={colors.dark} />
          </View>
        </LinearGradient>
      </View>

      {/* Categories */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <View style={styles.categoriesGrid}>
          {categories.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.categoryItem}>
              <LinearGradient colors={cat.gradient} style={styles.categoryIconBg}>
                <Ionicons name={cat.icon as any} size={28} color={colors.white} />
              </LinearGradient>
              <Text style={styles.categoryName} numberOfLines={1}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Near You */}
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Near You</Text>
          <Text style={styles.seeAll}>See All</Text>
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {[1,2,3].map((item) => (
            <View key={item} style={styles.providerCard}>
              <View style={styles.providerImagePlaceholder} />
              <Text style={styles.providerName}>Faisal Dar</Text>
              <Text style={styles.providerService}>Plumber • ⭐ 4.9</Text>
              <Text style={styles.providerDistance}>1.2 km away</Text>
              <TouchableOpacity style={styles.bookButton}>
                <Text style={styles.bookButtonText}>Book</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  locationText: {
    color: colors.white,
    fontFamily: typo.labelMD.fontFamily,
    marginHorizontal: 8,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.gold,
  },
  greeting: {
    fontFamily: typo.displayMD.fontFamily,
    fontSize: 28,
    color: colors.white,
  },
  subtitle: {
    fontFamily: typo.bodyLG.fontFamily,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
    marginBottom: 24,
  },
  searchBar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  searchText: {
    fontFamily: typo.bodyMD.fontFamily,
    color: colors.textMuted,
    marginLeft: 12,
  },
  aiCardContainer: {
    paddingHorizontal: 24,
    marginTop: -25,
  },
  aiCard: {
    borderRadius: 16,
    padding: 2.5, // Used to create a border gradient effect ideally
    shadowColor: colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  aiCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  aiTitle: {
    fontFamily: typo.h3.fontFamily,
    color: colors.dark,
    marginBottom: 2,
  },
  aiSub: {
    fontFamily: typo.labelSM.fontFamily,
    color: 'rgba(0,0,0,0.6)',
  },
  sectionContainer: {
    paddingHorizontal: 24,
    marginTop: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: typo.h2.fontFamily,
    color: colors.textPrimary,
  },
  seeAll: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.primary,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  categoryItem: {
    width: '30%',
    alignItems: 'center',
    marginBottom: 24,
  },
  categoryIconBg: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.textPrimary,
  },
  horizontalScroll: {
    overflow: 'visible',
  },
  providerCard: {
    width: 160,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 12,
    marginRight: 16,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  providerImagePlaceholder: {
    width: '100%',
    height: 100,
    backgroundColor: colors.bgTertiary,
    borderRadius: 12,
    marginBottom: 12,
  },
  providerName: {
    fontFamily: typo.h4.fontFamily,
    color: colors.textPrimary,
  },
  providerService: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textSecondary,
    marginVertical: 4,
  },
  providerDistance: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textMuted,
  },
  bookButton: {
    marginTop: 12,
    backgroundColor: colors.primaryPale,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  bookButtonText: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.primary,
  }
});
