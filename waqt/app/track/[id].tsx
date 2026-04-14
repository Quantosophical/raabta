import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { io } from 'socket.io-client';

export default function TrackingScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const [providerLocation, setProviderLocation] = useState({ lat: 34.0837, lng: 74.7973 }); // Defaults to Srinagar
  const [eta, setEta] = useState('8 mins');

  useEffect(() => {
    // Mock socket implementation
    const socket = io('http://localhost:3001');

    socket.on('provider:location', (data) => {
      if (data.providerId === 'provider_1') {
        setProviderLocation({ lat: data.lat, lng: data.lng });
      }
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <View style={styles.container}>
      {/* Map View Placeholder */}
      <View style={styles.mapArea}>
        <View style={styles.mapBg}>
          <Ionicons name="map" size={100} color={colors.textMuted} style={{ opacity: 0.2 }} />
        </View>

        {/* Back button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.dark} />
        </TouchableOpacity>

        {/* Mock Provider Marker on map */}
        <View style={[styles.marker, { top: '40%', left: '40%' }]}>
          <View style={styles.markerAvatar} />
          <View style={styles.markerTail} />
        </View>
      </View>

      {/* Bottom Tracking Card */}
      <View style={styles.bottomCard}>
        <View style={styles.dragHandle} />
        
        <View style={styles.statusRow}>
          <View>
            <Text style={styles.statusText}>En route to you</Text>
            <Text style={styles.etaText}>Arriving in {eta}</Text>
          </View>
          <View style={styles.distanceBadge}>
            <Text style={styles.distanceText}>1.2 km</Text>
          </View>
        </View>

        <View style={styles.providerRow}>
          <View style={styles.avatarMain} />
          <View style={styles.providerInfo}>
            <Text style={styles.name}>Zahoor Ahmed</Text>
            <Text style={styles.service}>Master Plumber</Text>
          </View>
          <View style={styles.contactRow}>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="call" size={20} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/(tabs)/chat' as any)}>
              <Ionicons name="chatbubble" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.cancelBtn}>
          <Text style={styles.cancelText}>Cancel Booking</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgTertiary,
  },
  mapArea: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#E5E3DF', // Google maps default bg approx
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapBg: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtn: {
    position: 'absolute',
    top: 60,
    left: 20,
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 24,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  marker: {
    position: 'absolute',
    alignItems: 'center',
  },
  markerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    borderWidth: 3,
    borderColor: colors.white,
  },
  markerTail: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 12,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: colors.white,
    marginTop: -2,
  },
  bottomCard: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 12,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 20,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  dragHandle: {
    width: 40,
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 24,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  statusText: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.primary,
    marginBottom: 4,
  },
  etaText: {
    fontFamily: typo.h2.fontFamily,
    color: colors.textPrimary,
  },
  distanceBadge: {
    backgroundColor: colors.primaryPale,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  distanceText: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.primary,
  },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    marginBottom: 24,
  },
  avatarMain: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.bgTertiary,
    marginRight: 16,
  },
  providerInfo: {
    flex: 1,
  },
  name: {
    fontFamily: typo.h3.fontFamily,
    color: colors.textPrimary,
  },
  service: {
    fontFamily: typo.bodyMD.fontFamily,
    color: colors.textSecondary,
    marginTop: 2,
  },
  contactRow: {
    flexDirection: 'row',
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primaryPale,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  cancelBtn: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  cancelText: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.error,
  }
});
