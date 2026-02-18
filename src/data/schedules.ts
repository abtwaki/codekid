import type { StudySchedule } from '../types/course';

export const STUDY_SCHEDULES: StudySchedule[] = [
  {
    id: '2weeks',
    label: '2 Weeks',
    durationWeeks: 2,
    description: 'Quick & fun! A few lessons each day.',
    minMinutesPerDay: 20,
  },
  {
    id: '1month',
    label: '1 Month',
    durationWeeks: 4,
    description: 'Steady pace. One or two lessons per day.',
    minMinutesPerDay: 15,
  },
  {
    id: '2months',
    label: '2 Months',
    durationWeeks: 8,
    description: 'Take your time. Perfect for beginners.',
    minMinutesPerDay: 10,
  },
  {
    id: '3months',
    label: '3 Months',
    durationWeeks: 12,
    description: 'Relaxed learning. One lesson every few days.',
    minMinutesPerDay: 10,
  },
];

export function getScheduleById(id: string): StudySchedule | undefined {
  return STUDY_SCHEDULES.find((s) => s.id === id);
}

/** Stages per week by schedule (so total stages fit in duration) */
export function getStagesPerWeek(scheduleId: string): number {
  const totalStages = 42; // HTML, CSS, JS (6 each) + React, Angular, Next.js, Node (6 each)
  const schedule = getScheduleById(scheduleId);
  if (!schedule) return 2;
  return Math.max(1, Math.ceil(totalStages / schedule.durationWeeks));
}
