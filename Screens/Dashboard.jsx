import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; 

const { width } = Dimensions.get('window');
const scale = width / 375;
const fs  = (size) => Math.round(size * scale);
const wp  = (px) => Math.round(px * (width / 375));

const Dashboard = ({ navigation }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
      const u = await AsyncStorage.getItem('user');
      if (u) setUser(JSON.parse(u));
    })();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.multiRemove(['token', 'user', 'tmpEmail']);
    navigation.replace('Login');
  };

  const quickActions = [
    { id: 1, title: 'Book Ride', icon: '🚗' },
    { id: 2, title: 'My Trips',  icon: '📍' },
    { id: 3, title: 'Wallet',    icon: '💳' },
    { id: 4, title: 'Support',   icon: '🎧' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greet}>Hi {user?.name || 'Traveller'} 👋</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.notif}>🔔</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Wallet Balance</Text>
        <Text style={styles.balanceAmt}>RS 42.50</Text>
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.grid}>
        {quickActions.map((act) => (
          <TouchableOpacity key={act.id} style={styles.actionBtn}>
            <Text style={styles.icon}>{act.icon}</Text>
            <Text style={styles.btnTxt}>{act.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
        <Text style={styles.logoutTxt}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: wp(20),
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 25,
  },
  greet: {
    fontSize: fs(24),
    fontWeight: 'bold',
    color: '#000',
  },
  notif: {
    fontSize: 22,
  },
  balanceCard: {
    backgroundColor: '#FF3951',
    borderRadius: 16,
    paddingVertical: 25,
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  balanceLabel: {
    fontSize: fs(14),
    color: '#FFFFFF',
    opacity: 0.9,
  },
  balanceAmt: {
    fontSize: fs(32),
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: fs(18),
    fontWeight: '600',
    color: '#000',
    marginBottom: 15,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionBtn: {
    width: '48%',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingVertical: 25,
    alignItems: 'center',
    marginBottom: 15,
  },
  icon: {
    fontSize: 32,
    marginBottom: 8,
  },
  btnTxt: {
    fontSize: fs(14),
    color: '#333',
    fontWeight: '500',
  },
  logoutBtn: {
    marginTop: 40,
    width: '100%',
    height: 50,
    backgroundColor: '#FF3951',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutTxt: {
    fontSize: fs(16),
    color: '#FFFFFF',
    fontWeight: '600',
  },
});