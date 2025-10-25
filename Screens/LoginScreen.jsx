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

const LoginScreen = ({ navigation }) => {
  const [email, setEmail]     = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading]   = useState(false);
 const [imgH, setImgH] = useState(0);
  const handleLogin = async () => {
    if (!email || !password) { Alert.alert('Fill both fields'); return; }
    setLoading(true);
    try {
      const res = await fetch('https://verified-auth.vercel.app/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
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
       <Image
        source={require('../images/Login.png')}
        style={styles.loginLogo}
        onLayout={(e) => setImgH(e.nativeEvent.layout.height)}   // ← read real height
      />
      <View style={[styles.titleOverlay, { top: imgH - 90 }]}>   
        <Text style={styles.loginText}>Welcome Back</Text>
        <Text style={styles.signInText}>Sign in to access your account</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter your email address"
          style={styles.input}
          placeholderTextColor="#C4C4"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          placeholder="Password"
          style={styles.input}
          placeholderTextColor="#C4C4"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
      </View>

      <View style={styles.optionsContainer}>
        <Text style={styles.rememberMeText}> # Remember me</Text>
        <TouchableOpacity><Text style={styles.forgetPasswordText}>Forget Password?</Text></TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={handleLogin} disabled={loading} style={styles.nextButton}>
          <Text style={styles.nextButtonText}>{loading ? 'Please wait…' : 'Next >'}</Text>
        </TouchableOpacity>

        <Text style={styles.registerRow}>
          New member ? <Text style={styles.registerLink} onPress={() => navigation.navigate('SignUp')}>Register now</Text>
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
},
  loginText: {
    fontSize: fs(24),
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
    marginTop: hp(-15),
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
    justifyContent: 'space-between',
    alignItems: 'center',
    width: wp(340),
  },
  rememberMeText: {
    fontSize: fs(11),
    color: '#000',
  },
  forgetPasswordText: {
    fontSize: fs(11),
    color: '#FF3951',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: hp(20),
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButton: {
    width: wp(340),
    height: hp(50),
    backgroundColor: '#FF3951',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    fontSize: fs(16),
    color: '#FFFFFF',
  },
  registerRow: {
    marginTop: hp(10),
    fontSize: fs(12),
    color: '#000',
  },
  registerLink: {
    fontSize: fs(12),
    color: '#FF3951',
  },
});

export default LoginScreen;