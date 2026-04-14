import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { colors } from '../../../constants/Colors';
import { typography as typo } from '../../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProviderScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Mock fetch
  const provider = {
    name: 'Zahoor Ahmed',
    service: 'Master Plumber',
    rating: 4.8,
    reviews: 328,
    jobs: 342,
    response: '12 min',
    experience: '6 yrs',
    location: 'Rajbagh, Srinagar',
    rate: '₹300/hr',
    bio: 'Professional plumber with over 6 years of experience in fixing leaks, installing new pipelines, and bathroom remodels.',
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Cover Photo */}
        <LinearGradient colors={colors.gradientDal} style={styles.coverPhoto}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={colors.white} />
          </TouchableOpacity>
        </LinearGradient>

        {/* Profile Info */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar} />
            <View style={styles.onlineStatus} />
          </View>
          
          <Text style={styles.name}>{provider.name}</Text>
          <Text style={styles.service}>{provider.service}</Text>
          
          <View style={styles.ratingRow}>
            <Ionicons name="star" color={colors.gold} size={16} />
            <Text style={styles.ratingText}>{provider.rating} ({provider.reviews} reviews)</Text>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.location}>{provider.location}</Text>
          </View>
          
          {/* AI Summary chip */}
          <View style={styles.aiChip}>
            <Ionicons name="sparkles" size={14} color={colors.gold} />
            <Text style={styles.aiChipText}>AI Summary: Consistently praised for punctuality.</Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{provider.jobs}</Text>
            <Text style={styles.statLabel}>Jobs</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{provider.rating}</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{provider.response}</Text>
            <Text style={styles.statLabel}>Response</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{provider.experience}</Text>
            <Text style={styles.statLabel}>Exp</Text>
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.bioText}>{provider.bio}</Text>
        </View>
      </ScrollView>

      {/* Action Bar */}
      <View style={styles.actionBar}>
        <View>
          <Text style={styles.rateLabel}>Starting from</Text>
          <Text style={styles.rateValue}>{provider.rate}</Text>
        </View>
        <View style={styles.actionBtns}>
          <TouchableOpacity 
            style={styles.chatBtn}
            onPress={() => router.push(`/chat/${id}` as any)}
          >
            <Ionicons name="chatbubble-outline" size={20} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.bookBtn}
            onPress={() => router.push(`/book/${id}` as any)}
          >
            <Text style={styles.bookText}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  coverPhoto: {
    height: 160,
    width: '100%',
  },
  backBtn: {
    position: 'absolute',
    top: 60,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 8,
  },
  profileSection: {
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: -50,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.bgTertiary,
    borderWidth: 4,
    borderColor: colors.white,
  },
  onlineStatus: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 20,
    height: 20,
    backgroundColor: colors.success,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: colors.white,
  },
  name: {
    fontFamily: typo.displayMD.fontFamily,
    fontSize: 24,
    color: colors.textPrimary,
  },
  service: {
    fontFamily: typo.h4.fontFamily,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.dark,
    marginLeft: 4,
  },
  dot: {
    marginHorizontal: 8,
    color: colors.textMuted,
  },
  location: {
    fontFamily: typo.bodySM.fontFamily,
    color: colors.textSecondary,
  },
  aiChip: {
    flexDirection: 'row',
    backgroundColor: colors.goldPale,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    marginTop: 16,
    alignItems: 'center',
  },
  aiChipText: {
    marginLeft: 6,
    fontFamily: typo.labelSM.fontFamily,
    color: colors.dark,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    marginTop: 24,
  },
  statBox: {
    alignItems: 'center',
  },
  statValue: {
    fontFamily: typo.h2.fontFamily,
    color: colors.primary,
  },
  statLabel: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textMuted,
    marginTop: 4,
  },
  section: {
    padding: 24,
  },
  sectionTitle: {
    fontFamily: typo.h2.fontFamily,
    color: colors.textPrimary,
    marginBottom: 12,
  },
  bioText: {
    fontFamily: typo.bodyLG.fontFamily,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: colors.surface,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 40,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  rateLabel: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textMuted,
  },
  rateValue: {
    fontFamily: typo.h2.fontFamily,
    color: colors.textPrimary,
  },
  actionBtns: {
    flexDirection: 'row',
  },
  chatBtn: {
    padding: 14,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 12,
    marginRight: 12,
  },
  bookBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  bookText: {
    fontFamily: typo.labelLG.fontFamily,
    color: colors.white,
  }
});
