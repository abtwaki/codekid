import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import type { LessonStage } from '../types/course';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1e293b',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#6366F1',
    fontWeight: '600',
    marginBottom: 20,
  },
  content: {
    fontSize: 17,
    lineHeight: 26,
    color: '#334155',
    marginBottom: 24,
  },
  source: {
    fontSize: 12,
    color: '#94a3b8',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#6366F1',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
});

export default function LessonScreen({
  stage,
  onStartExercise,
}: {
  stage: LessonStage;
  onStartExercise: () => void;
}) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.title}>{stage.title}</Text>
      <Text style={styles.description}>{stage.description}</Text>
      <Text style={styles.content}>{stage.content}</Text>
      {stage.sourceLabel && (
        <Text style={styles.source}>Content aligned with {stage.sourceLabel}</Text>
      )}
      <TouchableOpacity style={styles.button} onPress={onStartExercise} activeOpacity={0.8}>
        <Text style={styles.buttonText}>Do the exercise →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
