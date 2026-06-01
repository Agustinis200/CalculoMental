import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const ScoreBoard = ({ score, correct, total }) => {
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <View style={styles.container}>
      <View style={styles.scoreSection}>
        <Text style={styles.label}>Puntuación</Text>
        <Text style={styles.mainScore}>{score}</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Correctas</Text>
          <Text style={styles.statValue}>{correct}</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Total</Text>
          <Text style={styles.statValue}>{total}</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Precisión</Text>
          <Text style={styles.statValue}>{accuracy}%</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  scoreSection: {
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#e0e0e0',
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  mainScore: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statBox: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
});
