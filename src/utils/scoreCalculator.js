import { SCORE_RULES } from '../constants/difficulties';

export const calculateScore = (
  isCorrect,
  timeUsed,
  timeLimitSeconds
) => {
  if (!isCorrect) {
    return SCORE_RULES.INCORRECT;
  }

  const percentageUsed = timeUsed / timeLimitSeconds;

  if (percentageUsed < 0.75) {
    return SCORE_RULES.CORRECT_FAST;
  } else {
    return SCORE_RULES.CORRECT_ON_TIME;
  }
};

export const calculateTimeoutScore = () => {
  return SCORE_RULES.TIMEOUT;
};

export const calculateAccuracy = (correct, total) => {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
};

export const calculateAverageTime = (responses) => {
  if (responses.length === 0) return 0;
  const totalTime = responses.reduce((sum, response) => sum + response.timeUsed, 0);
  return (totalTime / responses.length).toFixed(2);
};

export const calculateGameStats = (responses) => {
  const total = responses.length;
  const correct = responses.filter((r) => r.isCorrect).length;
  const incorrect = total - correct;
  const totalScore = responses.reduce((sum, response) => sum + response.score, 0);
  const accuracy = calculateAccuracy(correct, total);
  const averageTime = calculateAverageTime(responses);

  return {
    total,
    correct,
    incorrect,
    totalScore,
    accuracy,
    averageTime,
  };
};
