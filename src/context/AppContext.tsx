import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import type { UserProgress, StudySchedule, LessonStage } from "../types/course";
import { ALL_STAGES, getTotalStages } from "../data/courseContent";
import { STUDY_SCHEDULES, getScheduleById } from "../data/schedules";
import * as progressStorage from "../services/progressStorage";

type AppContextType = {
  progress: UserProgress | null;
  schedule: StudySchedule | null;
  childName: string | null;
  stages: LessonStage[];
  totalStages: number;
  startCourse: (scheduleId: string, name: string) => Promise<void>;
  completeStageWithScore: (stageId: string, score: number) => Promise<void>;
  setCurrentStage: (index: number) => Promise<void>;
  resetApp: () => Promise<void>;
  refreshProgress: () => Promise<void>;
  hasCertificate: boolean;
  setHasCertificate: (v: boolean) => void;
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [childName, setChildNameState] = useState<string | null>(null);
  const [hasCertificate, setHasCertificate] = useState(false);

  const stages = ALL_STAGES;
  const totalStages = getTotalStages();
  const schedule = progress
    ? (getScheduleById(progress.scheduleId) ?? null)
    : null;

  const refreshProgress = useCallback(async () => {
    const [p, name, cert] = await Promise.all([
      progressStorage.loadProgress(),
      progressStorage.getChildName(),
      progressStorage.loadCertificate(),
    ]);
    setProgress(p);
    setChildNameState(name);
    setHasCertificate(!!cert);
  }, []);

  useEffect(() => {
    refreshProgress();
  }, [refreshProgress]);

  const startCourse = useCallback(async (scheduleId: string, name: string) => {
    await progressStorage.setChildName(name);
    const p = await progressStorage.startProgress(
      scheduleId as UserProgress["scheduleId"],
    );
    setProgress(p);
    setChildNameState(name);
  }, []);

  const completeStageWithScore = useCallback(
    async (stageId: string, score: number) => {
      await progressStorage.completeStage(stageId, score);
      await refreshProgress();
    },
    [refreshProgress],
  );

  const setCurrentStage = useCallback(
    async (index: number) => {
      await progressStorage.setCurrentStageIndex(index);
      await refreshProgress();
    },
    [refreshProgress],
  );

  const resetApp = useCallback(async () => {
    await progressStorage.resetProgress();
    setProgress(null);
    setChildNameState(null);
    setHasCertificate(false);
    await refreshProgress();
  }, [refreshProgress]);

  const value: AppContextType = {
    progress,
    schedule,
    childName,
    stages,
    totalStages,
    startCourse,
    completeStageWithScore,
    setCurrentStage,
    resetApp,
    refreshProgress,
    hasCertificate,
    setHasCertificate,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

export function useSchedules(): StudySchedule[] {
  return STUDY_SCHEDULES;
}
