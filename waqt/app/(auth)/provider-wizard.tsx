import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';

export default function ProviderWizardScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
    else router.replace('/(provider-tabs)' as any);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => step > 1 ? setStep(step - 1) : router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Become a Provider</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.progressRow}>
        {[1, 2, 3, 4, 5].map(s => (
          <View key={s} style={[styles.progressBar, s <= step && styles.progressBarActive]} />
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {step === 1 && (
          <View>
            <Text style={styles.stepTitle}>Profile Photo & Name</Text>
            <View style={styles.avatarPlaceholder}>
              <Ionicons name="camera" size={32} color={colors.white} />
            </View>
            <TextInput style={styles.input} placeholder="Full Name" />
            <TextInput style={styles.input} placeholder="Years of Experience" keyboardType="number-pad" />
          </View>
        )}

        {step === 2 && (
          <View>
            <Text style={styles.stepTitle}>Select Category</Text>
            <View style={styles.grid}>
              {['Plumbing', 'Electrician', 'Guides', 'Tutors', 'Wellness'].map((cat) => (
                <TouchableOpacity key={cat} style={styles.catBox}>
                  <Text style={styles.catText}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {step === 3 && (
          <View>
            <Text style={styles.stepTitle}>Qualifications & Bio</Text>
            <TextInput style={[styles.input, {height: 100}]} multiline placeholder="Tell customers about your expertise..." />
            <TouchableOpacity style={styles.uploadBtn}>
              <Text style={styles.uploadText}>Upload Certificates</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 4 && (
          <View>
            <Text style={styles.stepTitle}>ID Verification</Text>
            <TouchableOpacity style={styles.uploadBtn}>
              <Text style={styles.uploadText}>Scan Aadhar Card</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.uploadBtn}>
              <Text style={styles.uploadText}>Take a Selfie Selfie</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 5 && (
          <View>
            <Text style={styles.stepTitle}>Bank Details (Encrypted)</Text>
            <TextInput style={styles.input} placeholder="Account Holder Name" />
            <TextInput style={styles.input} placeholder="Account Number" keyboardType="number-pad" />
            <TextInput style={styles.input} placeholder="IFSC Code" />
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.submitBtn} onPress={handleNext}>
          <Text style={styles.submitText}>{step === 5 ? 'Submit for Verification' : 'Next'}</Text>
        </TouchableOpacity>
      </View>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 16,
    backgroundColor: colors.surface,
  },
  headerTitle: {
    fontFamily: typo.h3.fontFamily,
    color: colors.primary,
  },
  progressRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: colors.surface,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: colors.borderLight,
    marginHorizontal: 4,
    borderRadius: 3,
  },
  progressBarActive: {
    backgroundColor: colors.gold,
  },
  scrollContent: {
    padding: 24,
  },
  stepTitle: {
    fontFamily: typo.h2.fontFamily,
    color: colors.textPrimary,
    marginBottom: 24,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 16,
    fontFamily: typo.bodyMD.fontFamily,
    backgroundColor: colors.surface,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  catBox: {
    width: '48%',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  catText: {
    fontFamily: typo.labelMD.fontFamily,
  },
  uploadBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  uploadText: {
    color: colors.primary,
    fontFamily: typo.labelMD.fontFamily,
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  submitBtn: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitText: {
    fontFamily: typo.labelLG.fontFamily,
    color: colors.white,
    fontSize: 16,
  }
});
