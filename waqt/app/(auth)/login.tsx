import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../constants/Colors';
import { typography as typo } from '../../constants/Typography';
import { useAppStore } from '../../store';
import axios from 'axios';

// Mock API URL - Replace with actual once backend runs
const API_URL = 'http://localhost:3000/api';

export default function LoginScreen() {
  const router = useRouter();
  const { setToken, setUser } = useAppStore();
  
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');

  const handleSendOtp = async () => {
    if (phone.length < 10) return Alert.alert('Error', 'Enter valid 10 digit number');
    try {
      // Mocked Backend request
      // const res = await axios.post(`${API_URL}/auth/send-otp`, { phone });
      setStep('OTP');
    } catch (e) {
      // Ignore for mock UI flow
      setStep('OTP');
    }
  };

  const handleVerifyOtp = async () => {
    if (otp !== '123456') {
      return Alert.alert('Invalid OTP', 'Use 123456 for testing mock OTP');
    }
    
    try {
      // Mock successful login state
      setUser({
        id: 'user_1',
        name: 'Aadil',
        phone: phone,
        role: 'CUSTOMER'
      });
      setToken('mock_jwt_token_here');
      router.replace('/(auth)/role');
    } catch (e) {
      Alert.alert('Error', 'Verification failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>
        {step === 'PHONE' ? 'Enter your phone number to continue' : 'Enter the OTP sent to your phone'}
      </Text>

      {step === 'PHONE' ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="+91 Mobile Number"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            maxLength={10}
          />
          <TouchableOpacity style={styles.button} onPress={handleSendOtp}>
            <Text style={styles.buttonText}>Get OTP</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <TextInput
            style={styles.input}
            placeholder="OTP (use 123456)"
            keyboardType="number-pad"
            value={otp}
            onChangeText={setOtp}
            maxLength={6}
          />
          <TouchableOpacity style={styles.button} onPress={handleVerifyOtp}>
            <Text style={styles.buttonText}>Verify & Login</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontFamily: typo.h1.fontFamily,
    fontSize: 28,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: typo.bodyMD.fontFamily,
    color: colors.textSecondary,
    marginBottom: 32,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    fontFamily: typo.bodyLG.fontFamily,
    marginBottom: 16,
    backgroundColor: colors.surface,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    fontFamily: typo.labelLG.fontFamily,
    fontSize: 16,
  }
});
