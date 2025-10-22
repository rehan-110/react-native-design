import React from 'react';
import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';

const SplashScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../images/SplashLogo.png')}
        style={styles.logo}
      />
      <Text style={styles.text}>T r a v e l l o</Text>
      <TouchableOpacity
        style={styles.getStartedButton}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.getStartedButtonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF3951',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 152,
    marginTop: -50,
  },
  text: {
    fontSize: 40,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center', 
    marginTop: 10,
    fontFamily: 'cursive',
    fontWeight: "bold", 
    marginBottom: 50, 
  },
  getStartedButton: {
    position: 'absolute',
    bottom: 45, 
    left: 20,
    right: 20,
    height: 50,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  getStartedButtonText: {
    fontSize: 18,
    color: '#FF3951',
  },
});

export default SplashScreen;