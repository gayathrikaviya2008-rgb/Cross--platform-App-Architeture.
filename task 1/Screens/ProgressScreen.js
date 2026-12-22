import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import Header from '../components/Header';

export default function TasksScreen() {
  const tasks = [
    'Complete College Assignment',
    'Study Digital Electronics',
    'Prepare Project Report',
    'Practice Programming',
  ];

  return (
    <ScrollView style={styles.container}>
      <Header title="My Tasks" />

      {tasks.map((task, index) => (
        <View key={index} style={styles.task}>
          <Text style={styles.taskText}>
            {index + 1}. {task}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  task: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
  },
  taskText: {
    fontSize: 16,
    color: '#333333',
  },
});