// Utility functions for common operations

export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const getPerformanceColor = (accuracy) => {
  if (accuracy === 100) return '#4CAF50';
  if (accuracy >= 80) return '#8BC34A';
  if (accuracy >= 60) return '#FFC107';
  if (accuracy >= 40) return '#FF9800';
  return '#FF5252';
};

export const getPerformanceLabel = (accuracy) => {
  if (accuracy === 100) return 'Perfecto';
  if (accuracy >= 80) return 'Excelente';
  if (accuracy >= 60) return 'Bien';
  if (accuracy >= 40) return 'Aceptable';
  return 'Necesita práctica';
};

export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

export const throttle = (func, delay) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      func(...args);
      lastCall = now;
    }
  };
};
