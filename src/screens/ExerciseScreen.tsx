import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import type { Exercise } from '../types/course';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1e293b',
    marginBottom: 8,
  },
  instructions: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 24,
  },
  option: {
    backgroundColor: '#f8fafc',
    padding: 18,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionSelected: {
    borderColor: '#6366F1',
    backgroundColor: '#EEF2FF',
  },
  optionCorrect: {
    borderColor: '#22c55e',
    backgroundColor: '#f0fdf4',
  },
  optionWrong: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  optionText: {
    fontSize: 16,
    color: '#1e293b',
    fontWeight: '500',
  },
  feedback: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
  },
  feedbackCorrect: {
    backgroundColor: '#f0fdf4',
    color: '#166534',
  },
  feedbackWrong: {
    backgroundColor: '#fef2f2',
    color: '#b91c1c',
  },
  button: {
    backgroundColor: '#6366F1',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
});

export default function ExerciseScreen({
  exercise,
  onComplete,
}: {
  exercise: Exercise;
  onComplete: () => void;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const correctIndex = exercise.correctIndex ?? 0;
  const options = exercise.options || [];

  const correct = selectedIndex === correctIndex;

  const handleSubmit = () => {
    if (selectedIndex === null) return;
    setAnswered(true);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.title}>{exercise.title}</Text>
      <Text style={styles.instructions}>{exercise.instructions}</Text>

      {options.map((opt, i) => (
        <TouchableOpacity
          key={i}
          style={[
            styles.option,
            selectedIndex === i && !answered && styles.optionSelected,
            answered && i === correctIndex && styles.optionCorrect,
            answered && selectedIndex === i && i !== correctIndex && styles.optionWrong,
          ]}
          onPress={() => !answered && setSelectedIndex(i)}
          disabled={answered}
          activeOpacity={0.8}
        >
          <Text style={styles.optionText}>{opt}</Text>
        </TouchableOpacity>
      ))}

      {!answered ? (
        <TouchableOpacity
          style={[styles.button, selectedIndex === null && { opacity: 0.6 }]}
          onPress={handleSubmit}
          disabled={selectedIndex === null}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Check answer</Text>
        </TouchableOpacity>
      ) : (
        <>
          <View
            style={[
              styles.feedback as any,
              correct ? styles.feedbackCorrect : styles.feedbackWrong,
            ]}
          >
            <Text style={{ fontSize: 16, fontWeight: '600' }}>
              {correct ? 'Correct! Well done.' : 'Not quite. The correct answer is: ' + options[correctIndex]}
            </Text>
          </View>
          <TouchableOpacity style={styles.button} onPress={onComplete} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Continue to quiz →</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}
