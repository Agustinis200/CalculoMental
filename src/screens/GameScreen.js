import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { gameService } from '../services/gameService';
import { DIFFICULTIES } from '../constants/difficulties';
import { Timer } from '../components/Timer';
import { ScoreBoard } from '../components/ScoreBoard';
import { QuestionCard } from '../components/QuestionCard';
import { AnswerInput } from '../components/AnswerInput';
import { storageService } from '../services/storageService';

export const GameScreen = ({ route, navigation }) => {
  const { difficulty, gameMode, roundCount } = route.params;
  const [game, setGame] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [timeUsed, setTimeUsed] = useState(0);
  const [timerKey, setTimerKey] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState(null);
  const [choices, setChoices] = useState([]);
  const [trueFalseQuestion, setTrueFalseQuestion] = useState(null);
  const [timerCompleted, setTimerCompleted] = useState(false);
  const [timeoutHandled, setTimeoutHandled] = useState(false);

  const diffConfig = DIFFICULTIES[difficulty];

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const newGame = gameService.initializeGame(difficulty, gameMode, roundCount);
    setGame(newGame);
    generateNextQuestion(newGame);
  };

  const generateNextQuestion = (currentGame) => {
    const question = gameService.generateNextQuestion(difficulty);
    setCurrentQuestion(question);
    setQuestionStartTime(Date.now());
    setTimerCompleted(false);
    setTimeoutHandled(false);
    setTimerKey((prev) => prev + 1);

    if (gameMode === 'multipleChoice') {
      const multipleChoices = gameService.generateMultipleChoiceAnswers(
        question.answer
      );
      setChoices(multipleChoices);
    } else if (gameMode === 'trueFalse') {
      const trueFalse = gameService.generateTrueFalseQuestion(question.answer);
      setTrueFalseQuestion(trueFalse);
    }
  };

const handleTimeout = () => {
  if (timerCompleted || timeoutHandled) return;
    
    setTimeoutHandled(true);
    if (!currentQuestion) return;

    Alert.alert('⏱️ Tiempo Agotado', 'No respondiste a tiempo.', [
      {
        text: 'Continuar',
        onPress: () => {
          const updatedGame = gameService.processTimeout(game, currentQuestion);

          if (gameService.isGameFinished(updatedGame)) {
            finishGame(updatedGame);
          } else {
            setGame(updatedGame);
            generateNextQuestion(updatedGame);
          }
        },
      },
    ]);
  };

  const handleAnswer = (userAnswer) => {
    const endTime = Date.now();
    const timeUsedInSeconds = (endTime - questionStartTime) / 1000;
    setTimeUsed(timeUsedInSeconds);
    let displayedUserAnswer = userAnswer;
    let isCorrect;

    if (gameMode === 'trueFalse') {
      isCorrect =
        (userAnswer === 1 && trueFalseQuestion.isCorrect) ||
        (userAnswer === 0 && !trueFalseQuestion.isCorrect);
      displayedUserAnswer = userAnswer === 1 ? 'Verdadero' : 'Falso';
    } else {
      isCorrect = userAnswer == currentQuestion.answer;
    }

    const updatedGame = gameService.processAnswer(
      game,
      currentQuestion,
      userAnswer,
      timeUsedInSeconds,
      isCorrect
    );

    if (gameService.isGameFinished(updatedGame)) {
      finishGame(updatedGame);
    } else {
      const messageText = isCorrect ? '✓ ¡Correcto!' : '✗ Incorrecto';
      const messageIcon = isCorrect ? '🎉' : '❌';
      const correctAnswerDisplay =
        gameMode === 'trueFalse'
            ? (trueFalseQuestion.isCorrect ? 'Verdadero' : 'Falso')
            : currentQuestion.answer;

      Alert.alert(
        messageIcon + ' ' + messageText,
        `Tu respuesta: ${displayedUserAnswer}\nRespuesta correcta: ${correctAnswerDisplay}`,
        [
          {
            text: 'Siguiente',
            onPress: () => {
              setGame(updatedGame);
              generateNextQuestion(updatedGame);
            },
          },
        ]
    );
}
  };

  const finishGame = async (finalGame) => {
    const stats = gameService.getGameStats(finalGame);
    
    // Save to history
    await storageService.addGameToHistory({
      difficulty,
      gameMode,
      roundCount: finalGame.roundCount,
      ...stats,
      responses: finalGame.responses,
    });

    // Update best scores
    await storageService.updateBestScores({
      difficulty,
      gameMode,
      roundCount: finalGame.roundCount,
      totalScore: finalGame.totalScore,
      accuracy: stats.accuracy,
    });

    navigation.replace('Result', {
      stats,
      gameMode,
      difficulty,
      roundCount,
    });
  };

  if (!game || !currentQuestion) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loadingText}>Cargando...</Text>
      </SafeAreaView>
    );
  }

  const correctAnswers = game.responses.filter((r) => r.isCorrect).length;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          scrollEnabled={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.header}>
            <View>
              <Text style={styles.difficultyLabel}>{diffConfig.name}</Text>
              <Text style={styles.roundInfo}>
                Ronda {game.currentRound} de {game.roundCount}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                Alert.alert(
                  'Abandonar Juego',
                  '¿Deseas abandonar la partida?',
                  [
                    {
                      text: 'Cancelar',
                      onPress: () => { },
                      style: 'cancel',
                    },
                    {
                      text: 'Abandonar',
                      onPress: () => navigation.goBack(),
                      style: 'destructive',
                    },
                  ]
                );
              }}
              style={styles.exitButton}
            >
              <Text style={styles.exitButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScoreBoard
            score={game.totalScore}
            correct={correctAnswers}
            total={game.responses.length}
          />

          <Timer
            key={timerKey}
            initialSeconds={diffConfig.timeLimit}
            onTimeout={handleTimeout}
            isActive={true}
            isCompleted={timerCompleted}
          />

          <QuestionCard
            question={currentQuestion.question}
            subtitle={`Pregunta ${game.currentRound}/${game.roundCount}`}
          />

          {gameMode === 'trueFalse' && trueFalseQuestion && (
            <Text style={styles.displayAnswer}>
              Respuesta: {trueFalseQuestion.displayAnswer}
            </Text>
          )}
        </ScrollView>

        <View style={styles.inputContainer}>
          <AnswerInput
            mode={gameMode}
            onSubmit={handleAnswer}
            choices={choices}
            editable={true}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  inputContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  difficultyLabel: {
    fontSize: 14,
    color: '#999',
    marginBottom: 5,
  },
  roundInfo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  exitButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF5252',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exitButtonText: {
    fontSize: 24,
    color: '#fff',
  },
  loadingText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
  },
  displayAnswer: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#FF9800',
  },
});

