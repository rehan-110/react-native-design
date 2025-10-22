import React from 'react';
import { View, Image, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

const LoginScreen = ({navigation}) => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../images/SplashLogo.png')} 
        style={styles.loginLogo}
      />
      <Text style={styles.loginText}>Welcome Back</Text>
      <Text style={styles.signInText}>Sign in to access your account</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter your email address"
          style={styles.input}
          placeholderTextColor="#C4C4"
        />
        <TextInput
          placeholder="Password"
          style={styles.input}
          placeholderTextColor="#C4C4"
          secureTextEntry 
        />
      </View>

      <View style={styles.optionsContainer}>
        <Text style={styles.rememberMeText}> # Remember me</Text>
       <TouchableOpacity><Text style={styles.forgetPasswordText}>Forget Password?</Text></TouchableOpacity> 
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.nextButton}>
          <Text style={styles.nextButtonText}>Next ></Text>
        </TouchableOpacity>
        <Text style={styles.registerText}>New member ? <TouchableOpacity  onPress={() => navigation.navigate('SignUp')} style={styles.registerButton}><Text style={styles.registerButtonText}>Register now</Text></TouchableOpacity></Text>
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
    paddingTop: 30, 
  },
  loginLogo: {
    width: 200,
    height: 152,
    marginBottom: 10,
  },
  loginText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 5,
  },
  signInText: {
    fontSize: 14,
    color: '#000000',
    marginBottom: 40,
  },
  inputContainer: {
    width: 380,
    marginTop: 25,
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
    justifyContent: 'space-between', 
    alignItems: 'center', 
    width: 380, 
    marginTop: 0, 
  },
  rememberMeText: {
    fontSize: 11,
    color: '#000000',
  },
  forgetPasswordText: {
    fontSize: 11,
    color: '#FF3951',
  }, buttonContainer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButton: {
    width: 380,
    height: 50,
    backgroundColor: '#FF3951',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  registerText: {
    fontSize: 12,
    color: '#000000', 
    marginTop: 10,
    marginLeft: 7, 
  },
  registerButton: {
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerButtonText: {
    fontSize: 12,
    color: '#FF3951',
    position: 'relative',
    left: 90, 
    bottom: 12,
  }
});

export default LoginScreen;