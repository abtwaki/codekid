import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import type { StudySchedule } from '../types/course';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4FF',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1e293b',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cardSelected: {
    borderColor: '#6366F1',
    backgroundColor: '#EEF2FF',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
  },
  cardDesc: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    marginTop: 20,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#1e293b',
  },
  startButton: {
    backgroundColor: '#6366F1',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 28,
  },
  startButtonDisabled: {
    backgroundColor: '#94a3b8',
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
});

export default function ScheduleScreen({
  schedules,
  onStart,
}: {
  schedules: StudySchedule[];
  onStart: (scheduleId: string, childName: string) => void;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [childName, setChildName] = useState('');

  const canStart = selectedId && childName.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={20}
    >
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.title}>Choose your plan</Text>
        <Text style={styles.subtitle}>Pick how long you want to learn. You can do it!</Text>

        {schedules.map((s) => (
          <TouchableOpacity
            key={s.id}
            style={[styles.card, selectedId === s.id && styles.cardSelected]}
            onPress={() => setSelectedId(s.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.cardTitle}>{s.label}</Text>
            <Text style={styles.cardDesc}>{s.description}</Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.label}>Your name (or nickname)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Alex or Super Coder"
          placeholderTextColor="#94a3b8"
          value={childName}
          onChangeText={setChildName}
          autoCapitalize="words"
        />

        <TouchableOpacity
          style={[styles.startButton, !canStart && styles.startButtonDisabled]}
          onPress={() => canStart && onStart(selectedId!, childName.trim())}
          disabled={!canStart}
          activeOpacity={0.8}
        >
          <Text style={styles.startButtonText}>Start Learning</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
