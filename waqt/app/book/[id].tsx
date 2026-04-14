import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { colors } from '../../../constants/Colors';
import { typography as typo } from '../../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';

export default function BookingFlowScreen() {
  const { id, isMentalHealth } = useLocalSearchParams();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isAnonymous, setIsAnonymous] = useState(false);

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Select Service Options</Text>
      <View style={styles.optionCard}>
        <View>
          <Text style={styles.optionTitle}>Leak Assessment</Text>
          <Text style={styles.optionSub}>Diagnostic check</Text>
        </View>
        <Text style={styles.optionPrice}>₹200</Text>
      </View>
      <View style={[styles.optionCard, styles.optionCardActive]}>
        <View>
          <Text style={styles.optionTitle}>{isMentalHealth ? 'Counseling Session' : 'Pipe Repair'}</Text>
          <Text style={styles.optionSub}>{isMentalHealth ? '1 hour 1-on-1 virtual' : 'Includes minor parts'}</Text>
        </View>
        <Text style={styles.optionPrice}>₹500</Text>
      </View>
      
      {isMentalHealth === 'true' && (
        <View style={styles.sensitiveWarningContainer}>
          <Text style={styles.warningTitle}>This is a safe space 🕊️</Text>
          <Text style={styles.warningBody}>Your session is 100% encrypted and private.</Text>
          <TouchableOpacity 
            style={[styles.anonymousToggle, isAnonymous && styles.anonymousToggleActive]}
            onPress={() => setIsAnonymous(!isAnonymous)}
          >
            <Ionicons name={isAnonymous ? "checkmark-circle" : "ellipse-outline"} size={20} color={isAnonymous ? colors.success : colors.border} />
            <Text style={styles.anonymousText}>Book Anonymously (Provider only sees initials)</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Schedule Time</Text>
      <View style={styles.calendarStrip}>
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, idx) => (
          <View key={idx} style={[styles.dateBox, idx === 1 && styles.dateBoxActive]}>
            <Text style={[styles.dateTextLabel, idx === 1 && styles.dateTextActive]}>{day}</Text>
            <Text style={[styles.dateTextNum, idx === 1 && styles.dateTextActive]}>{12 + idx}</Text>
          </View>
        ))}
      </View>
      
      <Text style={styles.sectionMinTitle}>Available Time Slots</Text>
      <View style={styles.slotsGrid}>
        {['09:00 AM', '10:30 AM', '02:00 PM', '04:00 PM'].map((time, idx) => (
          <TouchableOpacity 
            key={idx} 
            style={[styles.slot, selectedTime === time && styles.slotActive]}
            onPress={() => setSelectedTime(time)}
          >
            <Text style={[styles.slotText, selectedTime === time && styles.slotTextActive]}>{time}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Add Details</Text>
      <TextInput
        style={styles.textArea}
        placeholder="Describe the issue in detail (e.g., pipe under the sink is leaking)..."
        multiline
        numberOfLines={4}
        textAlignVertical="top"
      />
      <TouchableOpacity style={styles.uploadBtn}>
        <Ionicons name="camera-outline" size={24} color={colors.primary} />
        <Text style={styles.uploadText}>Upload Photos</Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep4 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Checkout Summary</Text>
      
      <View style={styles.receipt}>
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Pipe Repair</Text>
          <Text style={styles.receiptValue}>₹500</Text>
        </View>
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Platform Fee</Text>
          <Text style={styles.receiptValue}>₹40</Text>
        </View>
        <View style={[styles.receiptRow, styles.receiptTotalRow]}>
          <Text style={styles.receiptTotalLabel}>Total</Text>
          <Text style={styles.receiptTotalValue}>₹540</Text>
        </View>
      </View>

      <Text style={styles.sectionMinTitle}>Payment Method</Text>
      <View style={styles.paymentMethod}>
        <Ionicons name="cash-outline" size={24} color={colors.primary} />
        <Text style={styles.paymentMethodText}>Cash on completion</Text>
        <Ionicons name="checkmark-circle" size={24} color={colors.success} style={{ marginLeft: 'auto' }} />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => step > 1 ? setStep(step - 1) : router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Service</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.progressRow}>
        {[1, 2, 3, 4].map(s => (
          <View key={s} style={[styles.progressBar, s <= step && styles.progressBarActive]} />
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding: 24 }}>
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        {step === 4 && renderStep4()}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.nextBtn}
          onPress={() => {
            if (step < 4) setStep(step + 1);
            else alert('Mock Booking Confirmed! Payment Razorpay interface goes here.');
          }}
        >
          <Text style={styles.nextText}>{step === 4 ? 'Confirm Booking' : 'Next Step'}</Text>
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
    color: colors.textPrimary,
  },
  progressRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: colors.border,
    marginHorizontal: 4,
    borderRadius: 2,
  },
  progressBarActive: {
    backgroundColor: colors.primary,
  },
  stepContainer: {
    flex: 1,
  },
  stepTitle: {
    fontFamily: typo.h2.fontFamily,
    color: colors.textPrimary,
    marginBottom: 24,
  },
  optionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    marginBottom: 12,
  },
  optionCardActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryPale,
  },
  optionTitle: {
    fontFamily: typo.h4.fontFamily,
    color: colors.textPrimary,
  },
  optionSub: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textMuted,
    marginTop: 4,
  },
  optionPrice: {
    fontFamily: typo.labelLG.fontFamily,
    color: colors.primary,
  },
  calendarStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  dateBox: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  dateBoxActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dateTextLabel: {
    fontFamily: typo.labelSM.fontFamily,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  dateTextNum: {
    fontFamily: typo.h3.fontFamily,
    color: colors.textPrimary,
  },
  dateTextActive: {
    color: colors.white,
  },
  sectionMinTitle: {
    fontFamily: typo.h4.fontFamily,
    color: colors.textPrimary,
    marginBottom: 12,
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  slot: {
    width: '45%',
    margin: 6,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    alignItems: 'center',
  },
  slotActive: {
    backgroundColor: colors.primaryPale,
    borderColor: colors.primary,
  },
  slotText: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.textSecondary,
  },
  slotTextActive: {
    color: colors.primary,
  },
  textArea: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    fontFamily: typo.bodyMD.fontFamily,
    minHeight: 120,
    backgroundColor: colors.surface,
  },
  uploadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    borderRadius: 12,
    marginTop: 20,
  },
  uploadText: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.primary,
    marginLeft: 8,
  },
  receipt: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 32,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  receiptLabel: {
    fontFamily: typo.bodyMD.fontFamily,
    color: colors.textSecondary,
  },
  receiptValue: {
    fontFamily: typo.labelMD.fontFamily,
    color: colors.textPrimary,
  },
  receiptTotalRow: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 12,
    marginTop: 4,
    marginBottom: 0,
  },
  receiptTotalLabel: {
    fontFamily: typo.h3.fontFamily,
    color: colors.textPrimary,
  },
  receiptTotalValue: {
    fontFamily: typo.h2.fontFamily,
    color: colors.primary,
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
  },
  paymentMethodText: {
    fontFamily: typo.labelMD.fontFamily,
    marginLeft: 12,
    color: colors.textPrimary,
  },
  sensitiveWarningContainer: {
    marginTop: 24,
    padding: 16,
    backgroundColor: '#F3E5F5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1BEE7',
  },
  warningTitle: {
    fontFamily: typo.h3.fontFamily,
    color: '#8E24AA',
    marginBottom: 4,
  },
  warningBody: {
    fontFamily: typo.bodySM.fontFamily,
    color: '#6A1B9A',
    marginBottom: 12,
  },
  anonymousToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 8,
  },
  anonymousToggleActive: {
    borderColor: colors.success,
    borderWidth: 1,
  },
  anonymousText: {
    marginLeft: 8,
    fontFamily: typo.labelSM.fontFamily,
    color: colors.dark,
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    backgroundColor: colors.surface,
  },
  nextBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 12,
  },
  nextText: {
    color: colors.white,
    fontFamily: typo.labelLG.fontFamily,
  }
});
