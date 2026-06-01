import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ScrollView,
  Alert,
  SafeAreaView,
} from 'react-native';
import { DIFFICULTIES } from '../constants/difficulties';
import { storageService } from '../services/storageService';

export const HomeScreen = ({ navigation }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState('EASY');
  const [selectedMode, setSelectedMode] = useState('classic');
  const [roundCount, setRoundCount] = useState(5);
  const [bestScore, setBestScore] = useState(0);

  useEffect(() => {
    loadBestScore();
  }, [selectedDifficulty, selectedMode]);

  const loadBestScore = async () => {
    const score = await storageService.getBestScore(selectedDifficulty, selectedMode);
    setBestScore(score);
  };

  const handleStartGame = () => {
    if (roundCount < 1) {
      Alert.alert('Error', 'Debe tener al menos 1 ronda');
      return;
    }

    navigation.navigate('Game', {
      difficulty: selectedDifficulty,
      gameMode: selectedMode,
      roundCount,
    });
  };

  const gameModes = [
    { id: 'classic', name: 'Modo Clásico', icon: '✏️' },
    { id: 'trueFalse', name: 'Verdadero/Falso', icon: '✓✗' },
    { id: 'multipleChoice', name: 'Opción Múltiple', icon: '⊙' },
  ];

  const handleViewHistory = () => {
    navigation.navigate('History');
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🧮 Cálculo Mental</Text>
        <Text style={styles.subtitle}>Desafía tu mente</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Dificultad</Text>
        <View style={styles.difficultyContainer}>
          {Object.entries(DIFFICULTIES).map(([key, value]) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.difficultyButton,
                selectedDifficulty === key && styles.difficultyButtonActive,
              ]}
              onPress={() => {
                setSelectedDifficulty(key);
                loadBestScore();
              }}
            >
              <Text
                style={[
                  styles.difficultyButtonText,
                  selectedDifficulty === key && styles.difficultyButtonTextActive,
                ]}
              >
                {value.name}
              </Text>
              <Text style={styles.difficultyTime}>{value.timeLimit}s</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Modo de Juego</Text>
        {gameModes.map((mode) => (
          <TouchableOpacity
            key={mode.id}
            style={[
              styles.modeButton,
              selectedMode === mode.id && styles.modeButtonActive,
            ]}
            onPress={() => {
              setSelectedMode(mode.id);
              loadBestScore();
            }}
          >
            <Text style={styles.modeIcon}>{mode.icon}</Text>
            <Text
              style={[
                styles.modeText,
                selectedMode === mode.id && styles.modeTextActive,
              ]}
            >
              {mode.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Rondas: {roundCount}</Text>
        <View style={styles.roundControls}>
          <TouchableOpacity
            style={styles.roundButton}
            onPress={() => setRoundCount(Math.max(1, roundCount - 1))}
          >
            <Text style={styles.roundButtonText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.roundValue}>{roundCount}</Text>
          <TouchableOpacity
            style={styles.roundButton}
            onPress={() => setRoundCount(Math.min(20, roundCount + 1))}
          >
            <Text style={styles.roundButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {bestScore > 0 && (
        <View style={styles.bestScoreSection}>
          <Text style={styles.bestScoreLabel}>Mejor Puntuación</Text>
          <Text style={styles.bestScore}>{bestScore}</Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.startButton}
        onPress={handleStartGame}
      >
        <Text style={styles.startButtonText}>🎮 INICIAR JUEGO</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.historyButton}
        onPress={handleViewHistory}
      >
        <Text style={styles.historyButtonText}>📊 VER HISTORIAL</Text>
      </TouchableOpacity>
    </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginVertical: 30,
    marginTop: 50,
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  difficultyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  difficultyButton: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 10,
    marginHorizontal: 5,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  difficultyButtonActive: {
    borderColor: '#2196F3',
    backgroundColor: '#E3F2FD',
  },
  difficultyButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
  },
  difficultyButtonTextActive: {
    color: '#2196F3',
  },
  difficultyTime: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
  modeButton: {
    flexDirection: 'row',
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
  },
  modeButtonActive: {
    borderColor: '#2196F3',
    backgroundColor: '#E3F2FD',
  },
  modeIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  modeText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  modeTextActive: {
    color: '#2196F3',
    fontWeight: 'bold',
  },
  roundControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  roundButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
  },
  roundButtonText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
  },
  roundValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    minWidth: 60,
    textAlign: 'center',
  },
  bestScoreSection: {
    backgroundColor: '#FFF9C4',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  bestScoreLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  bestScore: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FBC02D',
  },
  startButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  historyButton: {
    backgroundColor: '#FF9800',
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  historyButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});
