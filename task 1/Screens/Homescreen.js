import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import Header from '../components/Header';
import StatCard from '../components/StatCard';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Header title="Welcome Student!" />

      <Text style={styles.heading}>Dashboard</Text>

      <View style={styles.row}>
        <StatCard title="Total Tasks" value="10" />
        <StatCard title="Completed" value="6" />
      </View>

      <View style={styles.goal}>
        <Text style={styles.goalTitle}>Today's Goal</Text>
        <Text style={styles.description}>
          Stay focused and complete your daily tasks!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    marginHorizontal: -5,
  },
  goal: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginTop: 20,
  },
  goalTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#3157C8',
  },
  description: {
    fontSize: 15,
    marginTop: 10,
    color: '#555555',
  },
});