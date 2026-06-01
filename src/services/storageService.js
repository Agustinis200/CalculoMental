import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = '@game_history';
const BEST_SCORES_KEY = '@best_scores';

export const storageService = {
  // History management
  addGameToHistory: async (gameResult) => {
    try {
      const history = await storageService.getHistory();
      const newHistory = [
        {
          id: Date.now().toString(),
          timestamp: new Date().toISOString(),
          ...gameResult,
        },
        ...history,
      ];
      await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
      return newHistory;
    } catch (error) {
      console.error('Error adding game to history:', error);
      throw error;
    }
  },

  getHistory: async () => {
    try {
      const history = await AsyncStorage.getItem(HISTORY_KEY);
      return history ? JSON.parse(history) : [];
    } catch (error) {
      console.error('Error reading history:', error);
      return [];
    }
  },

  clearHistory: async () => {
    try {
      await AsyncStorage.removeItem(HISTORY_KEY);
    } catch (error) {
      console.error('Error clearing history:', error);
      throw error;
    }
  },

  // Best scores management
  updateBestScores: async (gameResult) => {
    try {
      const bestScores = await storageService.getBestScores();
      const { difficulty, gameMode, totalScore } = gameResult;
      const key = `${difficulty}_${gameMode}`;

      if (!bestScores[key]) {
        bestScores[key] = [];
      }

      bestScores[key].push({
        score: totalScore,
        timestamp: new Date().toISOString(),
        ...gameResult,
      });

      // Keep only top 10 scores
      bestScores[key].sort((a, b) => b.score - a.score);
      bestScores[key] = bestScores[key].slice(0, 10);

      await AsyncStorage.setItem(BEST_SCORES_KEY, JSON.stringify(bestScores));
      return bestScores;
    } catch (error) {
      console.error('Error updating best scores:', error);
      throw error;
    }
  },

  getBestScores: async () => {
    try {
      const scores = await AsyncStorage.getItem(BEST_SCORES_KEY);
      return scores ? JSON.parse(scores) : {};
    } catch (error) {
      console.error('Error reading best scores:', error);
      return {};
    }
  },

  getBestScore: async (difficulty, gameMode) => {
    try {
      const bestScores = await storageService.getBestScores();
      const key = `${difficulty}_${gameMode}`;
      const scores = bestScores[key] || [];
      return scores.length > 0 ? scores[0].score : 0;
    } catch (error) {
      console.error('Error getting best score:', error);
      return 0;
    }
  },

  clearAllData: async () => {
    try {
      await AsyncStorage.removeItem(HISTORY_KEY);
      await AsyncStorage.removeItem(BEST_SCORES_KEY);
    } catch (error) {
      console.error('Error clearing all data:', error);
      throw error;
    }
  },
};
