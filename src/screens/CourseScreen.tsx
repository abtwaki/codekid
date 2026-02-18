import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import type { LessonStage } from '../types/course';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4FF',
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1e293b',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cardLocked: {
    opacity: 0.7,
    backgroundColor: '#f1f5f9',
  },
  cardCurrent: {
    borderColor: '#6366F1',
    backgroundColor: '#EEF2FF',
  },
  cardDone: {
    borderColor: '#22c55e',
    backgroundColor: '#f0fdf4',
  },
  number: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e2e8f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  numberDone: {
    backgroundColor: '#22c55e',
  },
  numberCurrent: {
    backgroundColor: '#6366F1',
  },
  numberText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#64748b',
  },
  numberTextActive: {
    color: '#fff',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1e293b',
    flex: 1,
  },
  badge: {
    fontSize: 12,
    fontWeight: '600',
    color: '#22c55e',
  },
  badgeCurrent: {
    color: '#6366F1',
  },
});

export default function CourseScreen({
  stages,
  completedIds,
  currentIndex,
  onSelectStage,
}: {
  stages: LessonStage[];
  completedIds: string[];
  currentIndex: number;
  onSelectStage: (index: number) => void;
}) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.header}>
        <Text style={styles.title}>Your course</Text>
        <Text style={styles.subtitle}>
          {completedIds.length} of {stages.length} completed. Keep going!
        </Text>
      </View>

      {stages.map((stage, index) => {
        const completed = completedIds.includes(stage.id);
        const isCurrent = !completed && index === currentIndex;
        const locked = index > currentIndex && !completed;

        return (
          <TouchableOpacity
            key={stage.id}
            style={[
              styles.card,
              locked && styles.cardLocked,
              isCurrent && styles.cardCurrent,
              completed && styles.cardDone,
            ]}
            onPress={() => !locked && onSelectStage(index)}
            disabled={locked}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.number,
                completed && styles.numberDone,
                isCurrent && styles.numberCurrent,
              ]}
            >
              <Text
                style={[
                  styles.numberText,
                  (completed || isCurrent) && styles.numberTextActive,
                ]}
              >
                {index + 1}
              </Text>
            </View>
            <Text style={styles.cardTitle} numberOfLines={1}>
              {stage.title}
            </Text>
            {completed && <Text style={styles.badge}>Done</Text>}
            {isCurrent && <Text style={[styles.badge, styles.badgeCurrent]}>Next</Text>}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
