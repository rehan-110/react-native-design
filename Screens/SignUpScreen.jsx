import React from 'react';
import { View, Image, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

const SignUpScreen = ({navigation}) => {
  return (
  <View style={styles.container}>
    <Image
      source={require('../images/SplashLogo.png')} 
      style={styles.loginLogo}
    />
    <Text style={styles.getStartHeading}>Get Started</Text>
    <Text style={styles.byCreatingAccountText}>by creating a free account</Text>

    <View style={styles.inputContainer}>
      <TextInput
        placeholder="Full Name"
        style={styles.input}
        placeholderTextColor="#C4C4"
      />
      <TextInput
        placeholder="Valid Email"
        style={styles.input}
        placeholderTextColor="#C4C4"
      />
      <TextInput
        placeholder="Phone Number"
        style={styles.input}
        placeholderTextColor="#C4C4"
        keyboardType="numeric"
      />
      <TextInput
        placeholder="Strong Password"
        style={styles.input}
        placeholderTextColor="#C4C4"
        secureTextEntry 
      />
    </View>

    <View style={styles.optionsContainer}>
      <View style={styles.checkboxContainer}>
        <Text style={styles.termsText}>By checking this box you agree to our </Text>
        <Text style={styles.termsLink}>Terms and Conditions</Text>
      </View>
    </View>

    <View style={styles.buttonContainer}>
      <TouchableOpacity style={styles.signUpButton}>
        <Text style={styles.signUpButtonText}>Sign Up ></Text>
      </TouchableOpacity>
      <Text style={styles.loginText}>Already a Member ? <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.loginButton}><Text style={styles.loginButtonText}>Login</Text></TouchableOpacity></Text>
    </View>
  </View>
)};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start', 
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingTop: 30,
  },
  loginLogo: {
    width: 200,
    height: 152,
    marginBottom: 0,
  },
  getStartHeading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 0,
  },
  byCreatingAccountText: {
    fontSize: 14,
    color: '#000000',
    marginBottom: 0, 
  },
  inputContainer: {
    width: 380, 
    marginTop: 20, 
  },
  input: {
    color: '#000',
    width: '100%', 
    height: 50,
    borderRadius: 10, 
    backgroundColor: '#C4C4C433', 
    paddingHorizontal: 10, 
    marginBottom: 10, 
  },
  optionsContainer: {
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    width: 330,
    marginTop: 0, 
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center', 
    marginTop: 5, 
  },
  termsText: {
    fontSize: 11,
    color: '#000000',
  },
  termsLink: {
    fontSize: 11,
    color: '#FF3951',
    textDecorationLine: 'underline',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 20, 
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signUpButton: {
    width: 380,
    height: 50,
    backgroundColor: '#FF3951',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signUpButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  loginText: {
    fontSize: 12,
    color: '#000000', 
    marginTop: 10,
    marginLeft: 7,
  },
  loginButton: {
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    fontSize: 12,
    color: '#FF3951',
    position: 'relative',
    left: 115, 
    bottom: 12,
  }
});

export default SignUpScreen;