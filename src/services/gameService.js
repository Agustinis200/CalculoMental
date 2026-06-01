import {
  generateQuestion,
  generateMultipleChoices,
  generateWrongAnswer,
} from '../utils/questionGenerator';
import { calculateScore } from '../utils/scoreCalculator';
import { DIFFICULTIES } from '../constants/difficulties';

export const gameService = {
  initializeGame: (difficulty, gameMode, roundCount) => {
    return {
      difficulty,
      gameMode,
      roundCount,
      currentRound: 1,
      responses: [],
      totalScore: 0,
      startTime: Date.now(),
    };
  },

  generateNextQuestion: (difficulty) => {
    return generateQuestion(difficulty);
  },

  processAnswer: (game, currentQuestion, userAnswer, timeUsed, isCorrect) => {
    const timeLimitSeconds = DIFFICULTIES[game.difficulty].timeLimit;
    const score = calculateScore(isCorrect, timeUsed, timeLimitSeconds);

    const response = {
      roundNumber: game.currentRound,
      question: currentQuestion.question,
      correctAnswer: currentQuestion.answer,
      userAnswer,
      isCorrect,
      timeUsed,
      score,
      timestamp: new Date().toISOString(),
    };

    return {
      ...game,
      responses: [...game.responses, response],
      totalScore: game.totalScore + score,
      currentRound: game.currentRound + 1,
    };
  },

  processTimeout: (game, currentQuestion) => {
    const response = {
      roundNumber: game.currentRound,
      question: currentQuestion.question,
      correctAnswer: currentQuestion.answer,
      userAnswer: null,
      isCorrect: false,
      timeUsed: DIFFICULTIES[game.difficulty].timeLimit,
      score: -50,
      timestamp: new Date().toISOString(),
    };

    return {
      ...game,
      responses: [...game.responses, response],
      totalScore: game.totalScore - 50,
      currentRound: game.currentRound + 1,
    };
  },

  generateGameModesOptions: () => {
    return [
      { id: 'classic', name: 'Modo Clásico', icon: '✏️' },
      { id: 'trueFalse', name: 'Verdadero/Falso', icon: '✓✗' },
      { id: 'multipleChoice', name: 'Opción Múltiple', icon: '⊙' },
      { id: 'raceAgainstTime', name: 'Contra Reloj', icon: '⏱️' },
    ];
  },

  generateMultipleChoiceAnswers: (correctAnswer) => {
    return generateMultipleChoices(correctAnswer);
  },

  generateTrueFalseQuestion: (correctAnswer) => {
    const shouldBeWrong = Math.random() > 0.5;
    if (shouldBeWrong) {
      return {
        displayAnswer: generateWrongAnswer(correctAnswer),
        isCorrect: false,
      };
    }
    return {
      displayAnswer: correctAnswer,
      isCorrect: true,
    };
  },

  isGameFinished: (game) => {
    return game.currentRound > game.roundCount;
  },

  getGameStats: (game) => {
    const correct = game.responses.filter((r) => r.isCorrect).length;
    const incorrect = game.responses.length - correct;

    return {
      totalQuestions: game.responses.length,
      correctAnswers: correct,
      incorrectAnswers: incorrect,
      totalScore: game.totalScore,
      accuracy: game.responses.length > 0
        ? Math.round((correct / game.responses.length) * 100)
        : 0,
    };
  },
};
