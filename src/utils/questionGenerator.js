import { DIFFICULTIES } from '../constants/difficulties';

export const generateQuestion = (difficulty) => {
  const diffConfig = DIFFICULTIES[difficulty];
  const operation =
    diffConfig.operations[
      Math.floor(Math.random() * diffConfig.operations.length)
    ];
  const num1 = Math.floor(
    Math.random() * (diffConfig.range.max - diffConfig.range.min + 1) +
      diffConfig.range.min
  );
  const num2 = Math.floor(
    Math.random() * (diffConfig.range.max - diffConfig.range.min + 1) +
      diffConfig.range.min
  );

  // Avoid division by zero
  const actualNum2 = operation === '/' && num2 === 0 ? 1 : num2;

  const question = `${num1} ${operation} ${actualNum2}`;
  let answer;

  switch (operation) {
    case '+':
      answer = num1 + actualNum2;
      break;
    case '-':
      answer = num1 - actualNum2;
      break;
    case '*':
      answer = num1 * actualNum2;
      break;
    case '/':
      answer = Math.floor(num1 / actualNum2);
      break;
    default:
      answer = 0;
  }

  return {
    question,
    answer,
    num1,
    num2: actualNum2,
    operation,
  };
};

export const generateMultipleChoices = (correctAnswer) => {
  const choices = [correctAnswer];

  while (choices.length < 4) {
    const offset = Math.floor(Math.random() * 20) - 10;
    const newChoice = correctAnswer + offset;

    if (!choices.includes(newChoice) && newChoice > 0) {
      choices.push(newChoice);
    }
  }

  return choices.sort(() => Math.random() - 0.5);
};

export const generateWrongAnswer = (correctAnswer) => {
  const offset = Math.floor(Math.random() * 20) + 1;
  const wrongAnswer =
    Math.random() > 0.5 ? correctAnswer + offset : correctAnswer - offset;
  return Math.max(0, wrongAnswer);
};
