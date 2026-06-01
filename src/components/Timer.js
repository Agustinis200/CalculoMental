import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const Timer = ({ initialSeconds, onTimeout, isActive, isCompleted }) => {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);

  useEffect(() => {
    if (!isActive || isCompleted) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setTimeout(() => onTimeout?.(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, onTimeout, isCompleted]);

  useEffect(() => {
    setTimeLeft(initialSeconds);
  }, [initialSeconds]);

  const getColor = () => {
    if (isCompleted) return '#4CAF50';
    if (timeLeft <= 3) return '#FF5252';
    if (timeLeft <= 5) return '#FFC107';
    return '#2196F3';
  };

  return (
    <View style={[styles.container, { backgroundColor: getColor() }]}>
      <Text style={styles.timerText}>{timeLeft}s</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  timerText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
});
