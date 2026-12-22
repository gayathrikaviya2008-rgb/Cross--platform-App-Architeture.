import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import Header from '../components/Header';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Header title="My Profile" />

      <View style={styles.card}>
        <Text style={styles.heading}>Student Profile</Text>

        <Text style={styles.text}>Name: Student</Text>
        <Text style={styles.text}>Role: College Student</Text>
        <Text style={styles.text}>
          Project: Student Productivity App
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
  },
  heading: {
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#3157C8',
  },
  text: {
    fontSize: 16,
    marginBottom: 12,
    color: '#444444',
  },
});