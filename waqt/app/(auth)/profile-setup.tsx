import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { useAppStore } from '../../store';

export default function ProfileSetupScreen() {
  const router = useRouter();
  const { user } = useAppStore();
  const [name, setName] = useState(user?.name || '');
  const [lang, setLang] = useState('English');

  const handleComplete = () => {
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Complete Profile</Text>

      <TouchableOpacity style={styles.avatarPicker}>
        <View style={styles.avatarPlaceholder}>
          <Ionicons name="camera" size={32} color={colors.gold} />
        </View>
      </TouchableOpacity>

      <Text style={styles.label}>Full Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Aadil Bhat"
      />

      <Text style={styles.label}>Location</Text>
      <TouchableOpacity style={styles.locationBtn}>
        <Ionicons name="location" size={20} color={colors.primary} />
        <Text style={styles.locationText}>Use Current Location (Srinagar)</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Language Preference</Text>
      <View style={styles.langGroup}>
        {['English', 'اردو', 'Kashmiri'].map((l) => (
          <TouchableOpacity 
            key={l}
            style={[styles.langChip, lang === l && styles.langChipActive]}
            onPress={() => setLang(l)}
          >
            <Text style={[styles.langText, lang === l && styles.langTextActive]}>{l}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.submitBtn} onPress={handleComplete}>
        <Text style={styles.submitText}>Start Exploring</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontFamily: typo.h1.fontFamily,
    fontSize: 28,
    color: colors.primary,
    marginBottom: 32,
  },
  avatarPicker: {
    alignSelf: 'center',
    marginBottom: 32,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.gold,
  },
  label: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 16,
    fontFamily: typo.bodyLG.fontFamily,
    backgroundColor: colors.surface,
    marginBottom: 24,
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: colors.primaryLight,
    borderStyle: 'dashed',
    borderRadius: 8,
    marginBottom: 24,
  },
  locationText: {
    fontFamily: typo.bodyMD.fontFamily,
    color: colors.primary,
    marginLeft: 12,
  },
  langGroup: {
    flexDirection: 'row',
    marginBottom: 40,
  },
  langChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    marginRight: 12,
  },
  langChipActive: {
    backgroundColor: colors.gold,
    borderColor: colors.gold,
  },
  langText: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.textSecondary,
  },
  langTextActive: {
    color: colors.dark,
  },
  submitBtn: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 'auto',
  },
  submitText: {
    fontFamily: typo.labelLG.fontFamily,
    color: colors.white,
    fontSize: 16,
  }
});
