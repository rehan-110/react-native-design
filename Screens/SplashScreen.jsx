import React from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  PixelRatio,
} from 'react-native';

const { width, height } = Dimensions.get('window');
const scaleW = width / 375;                
const scaleH = height / 667;               
const fs = (size) => Math.round(size * Math.min(scaleW, scaleH)); 
const wp = (px) => Math.round(px * scaleW);
const hp = (px) => Math.round(px * scaleH);

const SplashScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image source={require('../images/SplashLogo.png')} style={styles.logo} />
      <Text style={styles.text}>T r a v e l l o</Text>

      <TouchableOpacity
        style={styles.getStartedButton}
        onPress={() => navigation.navigate('Login')}>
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
    width: wp(200),
    height: wp(152),
    marginTop: -hp(50),
  },
  text: {
    fontSize: fs(40),
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: hp(10),
    fontFamily: 'cursive',
    marginBottom: hp(50),
  },
  getStartedButton: {
    position: 'absolute',
    bottom: hp(45),
    left: wp(20),
    right: wp(20),
    height: hp(50),
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  getStartedButtonText: {
    fontSize: fs(18),
    color: '#FF3951',
  },
});

export default SplashScreen;