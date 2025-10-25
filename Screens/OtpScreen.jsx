import React, { useState } from 'react';
import {
  View, Text, TextInput, StyleSheet, TouchableOpacity, Dimensions, Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';  

const { width } = Dimensions.get('window');
const scale = width / 375;
const fs = (size) => Math.round(size * scale);

const OtpScreen = ({ navigation }) => {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (code.length !== 6) { Alert.alert('Enter 6-digit code'); return; }
    setLoading(true);
    try {
      const email = await AsyncStorage.getItem('tmpEmail');
      if (!email) throw new Error('No email found');
      const res = await fetch('https://verified-auth.vercel.app/api/auth/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Verification failed');
      await AsyncStorage.setItem('token', data.token);
      await AsyncStorage.setItem('user', JSON.stringify(data.user));
      navigation.replace('Dashboard');
    } catch (err) {
      Alert.alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP</Text>
      <Text style={styles.subTitle}>We sent a 6-digit code to your phone</Text>

      <View style={styles.boxRow}>
        {[...Array(6)].map((_, i) => (
          <TextInput
            key={i}
            style={styles.box}
            keyboardType="number-pad"
            maxLength={1}
            value={code[i] || ''}
            onChangeText={(txt) => {
              const arr = [...code];
              arr[i] = txt;
              setCode(arr.join(''));
              if (txt && i < 5) refs[i + 1]?.focus();
              if (!txt && i > 0) refs[i - 1]?.focus();
            }}
            ref={(r) => (refs[i] = r)}
          />
        ))}
      </View>

      <TouchableOpacity onPress={handleVerify} disabled={loading} style={styles.btn}>
        <Text style={styles.btnTxt}>{loading ? 'Verifying…' : 'Verify'}</Text>
      </TouchableOpacity>
    </View>
  );
};

let refs = [];

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingTop: 80,
  },
  title: {
    fontSize: fs(24),
    fontWeight: 'bold',
    color: '#000',
  },
  subTitle: {
    fontSize: fs(14),
    color: '#666',
    marginTop: 8,
    marginBottom: 40,
  },
  boxRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '70%',
  },
  box: {
    width: 45,
    height: 55,
    borderWidth: 1.5,
    borderColor: '#ccc',
    borderRadius: 8,
    textAlign: 'center',
    fontSize: fs(22),
    color: '#000',
  },
  btn: {
    marginTop: 50,
    width: '70%',
    height: 50,
    backgroundColor: '#FF3951',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnTxt: {
    fontSize: fs(16),
    color: '#FFFFFF',
    fontWeight: '600',
  },
});