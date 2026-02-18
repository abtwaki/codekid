import AsyncStorage from "@react-native-async-storage/async-storage";
import type {
  UserProgress,
  CertificateData,
  ScheduleId,
} from "../types/course";

const KEY_PROGRESS = "@codekid/progress";
const KEY_CERTIFICATE = "@codekid/certificate";
const KEY_CHILD_NAME = "@codekid/childName";

export async function loadProgress(): Promise<UserProgress | null> {
  try {
    const raw = await AsyncStorage.getItem(KEY_PROGRESS);
    if (!raw) return null;
    return JSON.parse(raw) as UserProgress;
  } catch {
    return null;
  }
}

export async function saveProgress(progress: UserProgress): Promise<void> {
  await AsyncStorage.setItem(KEY_PROGRESS, JSON.stringify(progress));
}

export async function startProgress(
  scheduleId: ScheduleId,
): Promise<UserProgress> {
  const progress: UserProgress = {
    scheduleId,
    startedAt: new Date().toISOString(),
    completedStageIds: [],
    quizScores: {},
    currentStageIndex: 0,
  };
  await saveProgress(progress);
  return progress;
}

export async function completeStage(
  stageId: string,
  quizScore: number,
): Promise<void> {
  const progress = await loadProgress();
  if (!progress) return;
  if (!progress.completedStageIds.includes(stageId)) {
    progress.completedStageIds.push(stageId);
  }
  progress.quizScores[stageId] = quizScore;
  progress.currentStageIndex = Math.max(
    progress.currentStageIndex,
    progress.completedStageIds.length,
  );
  await saveProgress(progress);
}

export async function setCurrentStageIndex(index: number): Promise<void> {
  const progress = await loadProgress();
  if (!progress) return;
  progress.currentStageIndex = index;
  await saveProgress(progress);
}

export async function loadCertificate(): Promise<CertificateData | null> {
  try {
    const raw = await AsyncStorage.getItem(KEY_CERTIFICATE);
    if (!raw) return null;
    return JSON.parse(raw) as CertificateData;
  } catch {
    return null;
  }
}

export async function saveCertificate(data: CertificateData): Promise<void> {
  await AsyncStorage.setItem(KEY_CERTIFICATE, JSON.stringify(data));
}

export async function getChildName(): Promise<string | null> {
  return AsyncStorage.getItem(KEY_CHILD_NAME);
}

export async function setChildName(name: string): Promise<void> {
  await AsyncStorage.setItem(KEY_CHILD_NAME, name);
}

export async function resetProgress(): Promise<void> {
  await AsyncStorage.multiRemove([
    KEY_PROGRESS,
    KEY_CERTIFICATE,
    KEY_CHILD_NAME,
  ]);
}
