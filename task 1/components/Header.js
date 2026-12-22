import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header({ title }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>
        AI Student Productivity App
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#3157C8',
    padding: 25,
    borderRadius: 15,
    marginBottom: 20,
  },
  title: {
    fontSize: 25,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#E0E7FF',
    marginTop: 8,
  },
});