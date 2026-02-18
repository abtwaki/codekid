// Course & curriculum types (aligned with freeCodeCamp API + local schedule)

export type ScheduleId = "2weeks" | "1month" | "2months" | "3months";

export interface StudySchedule {
  id: ScheduleId;
  label: string;
  durationWeeks: number;
  description: string;
  minMinutesPerDay: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface Exercise {
  id: string;
  title: string;
  instructions: string;
  type: "multiple-choice" | "fill-blank" | "order" | "code";
  options?: string[];
  correctIndex?: number;
  starterCode?: string;
  hint?: string;
  solutionSnippet?: string;
}

export interface LessonStage {
  id: string;
  order: number;
  title: string;
  description: string;
  content: string; // HTML/markdown-like content for display
  sourceLabel?: string; // e.g. "freeCodeCamp", "MDN"
  sourceUrl?: string;
  exercise: Exercise;
  quiz: QuizQuestion[];
}

export type CourseTopic =
  | "html"
  | "css"
  | "javascript"
  | "react"
  | "angular"
  | "nextjs"
  | "nodejs";

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  price: number;
  lessons: LessonStage[];
  totalLessons: number;
  difficulty: string;
  duration: string;
  icon: string;
  topic?: CourseTopic;
  stages?: LessonStage[]; // For backward compatibility
}

export interface UserProgress {
  scheduleId: ScheduleId;
  startedAt: string; // ISO date
  completedStageIds: string[];
  quizScores: Record<string, number>; // stageId -> score 0-100
  currentStageIndex: number;
}

export interface CertificateData {
  name: string;
  completedAt: string;
  scheduleLabel: string;
  totalStages: number;
}
