import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';

const mockResults = [
  { id: '1', name: 'Zahoor Ahmed', service: 'Master Plumber', rating: 4.8, reviews: 120, distance: '0.8 km', price: '₹300/hr', available: true },
  { id: '2', name: 'Farooq Electrician', service: 'Electrician', rating: 4.9, reviews: 85, distance: '1.5 km', price: '₹400/hr', available: false },
  { id: '3', name: 'Gulzar Bhat', service: 'Carpenter', rating: 4.7, reviews: 42, distance: '2.1 km', price: '₹350/hr', available: true }
];

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [isMapView, setIsMapView] = useState(false);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={colors.primary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search services, providers, keywords..."
            value={query}
            onChangeText={setQuery}
          />
          <TouchableOpacity>
            <Ionicons name="mic" size={20} color={colors.primary} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* AI Search Suggestion Box */}
      {query.length > 0 && (
        <View style={styles.aiSuggestion}>
          <Ionicons name="sparkles" size={16} color={colors.gold} />
          <Text style={styles.aiText}>Showing top rated providers near you based on "{query}"</Text>
        </View>
      )}

      {/* Toggles */}
      <View style={styles.toggleRow}>
        <Text style={styles.resultCount}>3 Providers found</Text>
        <View style={styles.toggleGroup}>
          <TouchableOpacity 
            style={[styles.toggleBtn, !isMapView && styles.toggleBtnActive]} 
            onPress={() => setIsMapView(false)}>
            <Ionicons name="list" size={18} color={!isMapView ? colors.white : colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.toggleBtn, isMapView && styles.toggleBtnActive]} 
            onPress={() => setIsMapView(true)}>
            <Ionicons name="map" size={18} color={isMapView ? colors.white : colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* List View */}
      {!isMapView ? (
        <FlatList
          data={mockResults}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 100 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardLeft}>
                <View style={styles.avatarPlaceholder} />
                {item.available && <View style={styles.onlineDot} />}
              </View>
              <View style={styles.cardCenter}>
                <Text style={styles.providerName}>{item.name}</Text>
                <Text style={styles.serviceName}>{item.service}</Text>
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={14} color={colors.gold} />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                  <Text style={styles.reviewsText}>({item.reviews} reviews)</Text>
                </View>
                <View style={styles.locationRow}>
                  <Text style={styles.chipText}>{item.distance}</Text>
                  <Text style={styles.chipText}> • {item.price}</Text>
                </View>
              </View>
              <View style={styles.cardRight}>
                <TouchableOpacity style={styles.bookBtn}>
                  <Text style={styles.bookText}>Book</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      ) : (
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map-outline" size={64} color={colors.border} />
          <Text style={styles.mapText}>react-native-maps view</Text>
          <Text style={styles.mapSub}>Provider pins would show here</Text>
        </View>
      )}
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
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 16,
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontFamily: typo.bodyMD.fontFamily,
  },
  filterBtn: {
    marginLeft: 16,
    padding: 12,
    backgroundColor: colors.primaryPale,
    borderRadius: 8,
  },
  aiSuggestion: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.goldPale,
    marginHorizontal: 24,
    marginTop: 16,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(201, 162, 39, 0.2)',
  },
  aiText: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.dark,
    marginLeft: 8,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginVertical: 16,
  },
  resultCount: {
    fontFamily: typo.h4.fontFamily,
    color: colors.textPrimary,
  },
  toggleGroup: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  toggleBtn: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  toggleBtnActive: {
    backgroundColor: colors.primary,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    marginHorizontal: 24,
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  cardLeft: {
    marginRight: 16,
    position: 'relative',
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primaryPale,
  },
  onlineDot: {
    width: 14,
    height: 14,
    backgroundColor: colors.success,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.white,
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  cardCenter: {
    flex: 1,
  },
  providerName: {
    fontFamily: typo.h3.fontFamily,
    color: colors.textPrimary,
  },
  serviceName: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.primary,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.dark,
    marginLeft: 4,
  },
  reviewsText: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textMuted,
    marginLeft: 4,
  },
  locationRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  chipText: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textSecondary,
    backgroundColor: colors.bgTertiary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  cardRight: {
    justifyContent: 'center',
  },
  bookBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  bookText: {
    color: colors.white,
    fontFamily: typo.labelMD.fontFamily,
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: colors.bgTertiary,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 24,
    marginBottom: 100,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  mapText: {
    marginTop: 16,
    fontFamily: typo.h3.fontFamily,
    color: colors.textSecondary,
  },
  mapSub: {
    marginTop: 4,
    fontFamily: typo.bodyMD.fontFamily,
    color: colors.textMuted,
  }
});
