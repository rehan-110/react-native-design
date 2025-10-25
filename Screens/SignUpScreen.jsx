import React, { useState } from 'react';
import {
  View, Image, Text, TextInput, StyleSheet, TouchableOpacity, Dimensions, Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';  

const { width, height } = Dimensions.get('window');
const scaleW = width / 375;
const scaleH = height / 667;
const fs  = (size) => Math.round(size * Math.min(scaleW, scaleH));
const wp  = (px) => Math.round(px * scaleW);
const hp  = (px) => Math.round(px * scaleH);

const SignUpScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [imgH, setImgH] = useState(0);

  const handleRegister = async () => {
    if (!name || !email || !password) { Alert.alert('Please fill all fields'); return; }
    setLoading(true);
    try {
      const res = await fetch('https://verified-auth.vercel.app/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed');
      await AsyncStorage.setItem('tmpEmail', email);
      navigation.navigate('Otp');
    } catch (err) {
      Alert.alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image
  source={require('../images/Login.png')}
  style={styles.loginLogo}
  onLayout={(e) => setImgH(e.nativeEvent.layout.height)}   // ← read real height
/>
      <View style={[styles.titleOverlay, { top: imgH - 100 }]}>   
  <Text style={styles.loginText}>Get Started</Text>
  <Text style={styles.signInText}>by creating a free account.</Text>
</View>

      <View style={styles.inputContainer}>
        <TextInput placeholder="Full Name" style={styles.input} placeholderTextColor="#C4C4" value={name} onChangeText={setName} />
        <TextInput placeholder="Valid Email" style={styles.input} placeholderTextColor="#C4C4" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <TextInput placeholder="Phone Number" style={styles.input} placeholderTextColor="#C4C4" value={phone} onChangeText={setPhone} keyboardType="numeric" />
        <TextInput placeholder="Strong Password" style={styles.input} placeholderTextColor="#C4C4" value={password} onChangeText={setPassword} secureTextEntry />
      </View>

      <View style={styles.optionsContainer}>
        <View style={styles.checkboxContainer}>
          <Text style={styles.termsText}>By checking this box you agree to our </Text>
          <Text style={styles.termsLink}>Terms and Conditions</Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={handleRegister} disabled={loading} style={styles.signUpButton}>
          <Text style={styles.signUpButtonText}>{loading ? 'Please wait…' : 'Next >'}</Text>
        </TouchableOpacity>

        <Text style={styles.loginRow}>
          Already a Member ? <Text style={styles.loginLink} onPress={() => navigation.navigate('Login')}>Login</Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop: hp(30),
  },
  loginLogo: {
    width: wp(321),
    height: wp(251),
    marginBottom: hp(10),
    alignSelf: 'flex-end',
    marginRight: wp(-12),
  },
titleOverlay: {
  position: 'absolute',
  backgroundColor: 'transparent',
  alignSelf: 'center',
  //  marginTop: 150,
},
  loginText: {
    fontSize: fs(36),
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },
  signInText: {
    fontSize: fs(14),
    color: '#000',
    textAlign: 'center',
    marginTop: 2,
  },
  inputContainer: {
    width: wp(340),
    marginTop: hp(-30),
  },
  input: {
    color: '#000',
    width: '100%',
    height: hp(50),
    borderRadius: 10,
    backgroundColor: '#C4C4C433',
    paddingHorizontal: wp(10),
    marginBottom: hp(10),
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: wp(330),
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  termsText: {
    fontSize: fs(11),
    color: '#000',
  },
  termsLink: {
    fontSize: fs(11),
    color: '#FF3951',
    textDecorationLine: 'underline',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: hp(20),
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signUpButton: {
    width: wp(340),
    height: hp(50),
    backgroundColor: '#FF3951',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signUpButtonText: {
    fontSize: fs(16),
    color: '#FFFFFF',
  },
  loginRow: {
    marginTop: hp(10),
    fontSize: fs(12),
    color: '#000',
  },
  loginLink: {
    fontSize: fs(12),
    color: '#FF3951',
  },
});

export default SignUpScreen;