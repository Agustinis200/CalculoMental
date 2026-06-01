import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const QuestionCard = ({ question, subtitle, isCorrect }) => {
  return (
    <View
      style={[
        styles.container,
        isCorrect === true && styles.correctCard,
        isCorrect === false && styles.incorrectCard,
      ]}
    >
      <Text style={styles.subtitle}>{subtitle}</Text>
      <Text style={styles.question}>{question}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 30,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  correctCard: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
  },
  incorrectCard: {
    borderColor: '#FF5252',
    backgroundColor: '#FFEBEE',
  },
  subtitle: {
    fontSize: 12,
    color: '#999',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  question: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
});
