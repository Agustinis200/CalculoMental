import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';

export const AnswerInput = ({
  mode,
  onSubmit,
  choices,
  placeholder = 'Escribe tu respuesta',
  editable = true,
}) => {
  const [userAnswer, setUserAnswer] = useState('');

  const handleSubmit = () => {
    if (userAnswer.trim()) {
      onSubmit(parseInt(userAnswer));
      setUserAnswer('');
    }
  };

  const handleChoice = (choice) => {
    onSubmit(choice);
  };

  if (mode === 'trueFalse') {
    return (
      <View style={styles.container}>
        <TouchableOpacity
          style={[styles.button, styles.trueButton]}
          onPress={() => handleChoice(1)}
          disabled={!editable}
        >
          <Text style={styles.buttonText}>✓ VERDADERO</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.falseButton]}
          onPress={() => handleChoice(0)}
          disabled={!editable}
        >
          <Text style={styles.buttonText}>✗ FALSO</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (mode === 'multipleChoice' && choices) {
    return (
      <View style={styles.container}>
        <FlatList
          data={choices}
          keyExtractor={(item, index) => index.toString()}
          scrollEnabled={false}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={[styles.choiceButton, styles.button]}
              onPress={() => handleChoice(item)}
              disabled={!editable}
            >
              <Text style={styles.choiceText}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    );
  }

  // Classic mode (text input)
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        keyboardType="number-pad"
        value={userAnswer}
        onChangeText={setUserAnswer}
        editable={editable}
      />
      <TouchableOpacity
        style={[styles.button, styles.submitButton]}
        onPress={handleSubmit}
        disabled={!editable}
      >
        <Text style={styles.buttonText}>ENVIAR</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  input: {
    borderWidth: 2,
    borderColor: '#2196F3',
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  submitButton: {
    backgroundColor: '#2196F3',
  },
  trueButton: {
    backgroundColor: '#4CAF50',
  },
  falseButton: {
    backgroundColor: '#FF5252',
  },
  choiceButton: {
    backgroundColor: '#f0f0f0',
    borderWidth: 2,
    borderColor: '#ddd',
    paddingVertical: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  choiceText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
});
