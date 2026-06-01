export const DIFFICULTIES = {
  EASY: {
    id: 'easy',
    name: 'Fácil',
    timeLimit: 15,
    range: { min: 1, max: 10 },
    operations: ['+', '-', '*'],
  },
  MEDIUM: {
    id: 'medium',
    name: 'Medio',
    timeLimit: 10,
    range: { min: 1, max: 50 },
    operations: ['+', '-', '*', '/'],
  },
  HARD: {
    id: 'hard',
    name: 'Difícil',
    timeLimit: 7,
    range: { min: 1, max: 100 },
    operations: ['+', '-', '*', '/'],
  },
};

export const GAME_MODES = {
  CLASSIC: 'classic',
  TRUE_FALSE: 'trueFalse',
  MULTIPLE_CHOICE: 'multipleChoice',
  RACE_AGAINST_TIME: 'raceAgainstTime',
};

export const GAME_MODE_NAMES = {
  classic: 'Modo Clásico',
  trueFalse: 'Verdadero/Falso',
  multipleChoice: 'Opción Múltiple',
  raceAgainstTime: 'Contra Reloj',
};

export const SCORE_RULES = {
  CORRECT_FAST: 100,
  CORRECT_ON_TIME: 70,
  INCORRECT: -30,
  TIMEOUT: -50,
};
