import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { DIFFICULTIES, GAME_MODE_NAMES } from '../constants/difficulties';

export const ResultScreen = ({ route, navigation }) => {
  const { stats, gameMode, difficulty, roundCount } = route.params;
  const diffConfig = DIFFICULTIES[difficulty];

  const getPerformanceMessage = () => {
    if (stats.accuracy === 100) return '🌟 ¡Perfecto!';
    if (stats.accuracy >= 80) return '🎉 ¡Excelente!';
    if (stats.accuracy >= 60) return '👍 ¡Bien!';
    if (stats.accuracy >= 40) return '💪 ¡Buen intento!';
    return '📚 Sigue practicando';
  };

  const handlePlayAgain = () => {
    navigation.replace('Game', {
      difficulty,
      gameMode,
      roundCount,
    });
  };

  const handleGoHome = () => {
    navigation.replace('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.performanceMessage}>
            {getPerformanceMessage()}
          </Text>
          <Text style={styles.scoreTitle}>Puntuación Final</Text>
          <Text style={styles.score}>{stats.totalScore}</Text>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statCardLabel}>Preguntas</Text>
            <Text style={styles.statCardValue}>{stats.total}</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statCardLabel}>Correctas</Text>
            <Text style={[styles.statCardValue, styles.correctValue]}>
              {stats.correctAnswers}
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statCardLabel}>Incorrectas</Text>
            <Text style={[styles.statCardValue, styles.incorrectValue]}>
              {stats.incorrectAnswers}
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statCardLabel}>Precisión</Text>
            <Text style={styles.statCardValue}>{stats.accuracy}%</Text>
          </View>
        </View>

        <View style={styles.detailsSection}>
          <Text style={styles.detailsTitle}>Detalles</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Dificultad:</Text>
            <Text style={styles.detailValue}>{diffConfig.name}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Modo:</Text>
            <Text style={styles.detailValue}>{GAME_MODE_NAMES[gameMode]}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Rondas Completadas:</Text>
            <Text style={styles.detailValue}>{roundCount}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Tiempo Promedio:</Text>
            <Text style={styles.detailValue}>{stats.averageTime}s</Text>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.playAgainButton]}
            onPress={handlePlayAgain}
          >
            <Text style={styles.buttonText}>🔄 Jugar de Nuevo</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.homeButton]}
            onPress={handleGoHome}
          >
            <Text style={styles.buttonText}>🏠 Ir al Inicio</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingVertical: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#e0e0e0',
  },
  performanceMessage: {
    fontSize: 36,
    marginBottom: 15,
  },
  scoreTitle: {
    fontSize: 16,
    color: '#999',
    marginBottom: 5,
  },
  score: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
  },
  statCardLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  statCardValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  correctValue: {
    color: '#4CAF50',
  },
  incorrectValue: {
    color: '#FF5252',
  },
  detailsSection: {
    backgroundColor: '#F9F9F9',
    borderRadius: 10,
    padding: 20,
    marginBottom: 30,
  },
  detailsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    color: '#2196F3',
    fontWeight: 'bold',
  },
  buttonContainer: {
    marginTop: 20,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  playAgainButton: {
    backgroundColor: '#4CAF50',
  },
  homeButton: {
    backgroundColor: '#2196F3',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});
