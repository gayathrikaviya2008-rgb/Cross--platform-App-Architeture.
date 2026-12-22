import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatCard({ title, value }) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    margin: 5,
    elevation: 3,
  },
  value: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#3157C8',
  },
  title: {
    fontSize: 14,
    marginTop: 8,
    color: '#555555',
  },
});