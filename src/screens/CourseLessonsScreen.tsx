import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { courseCatalog } from "../data/courseCatalog";
import {
  markLessonCompleted,
  getCourseProgress,
  isCourseEnrolled,
} from "../services/enrollmentService";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F4FF",
    padding: 24,
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  courseIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  courseTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1e293b",
    textAlign: "center",
    marginBottom: 8,
  },
  courseMeta: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
  },
  progress: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  progressText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e293b",
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: "#e2e8f0",
    borderRadius: 4,
    marginLeft: 16,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#10B981",
    borderRadius: 4,
  },
  lessonCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  lessonCardCompleted: {
    backgroundColor: "#f0fdf4",
    borderWidth: 2,
    borderColor: "#22c55e",
  },
  lessonCardCurrent: {
    backgroundColor: "#EEF2FF",
    borderWidth: 2,
    borderColor: "#6366F1",
  },
  lessonCardLocked: {
    backgroundColor: "#f3f4f6",
    borderWidth: 2,
    borderColor: "#94a3b8",
  },
  lessonHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  lessonNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#e2e8f0",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    fontWeight: "700",
    color: "#64748b",
  },
  lessonNumberCompleted: {
    backgroundColor: "#22c55e",
    color: "#fff",
  },
  lessonNumberCurrent: {
    backgroundColor: "#6366F1",
    color: "#fff",
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 4,
  },
  lessonDescription: {
    fontSize: 14,
    color: "#64748b",
  },
  lessonStatus: {
    fontSize: 20,
    marginLeft: 8,
  },
  button: {
    backgroundColor: "#6366F1",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#94a3b8",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
  backButton: {
    backgroundColor: "#64748b",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 16,
  },
});

interface CourseLessonsScreenProps {
  courseId: string;
  onBack: () => void;
  onLessonSelect: (lesson: any, lessonIndex: number) => void;
}

export default function CourseLessonsScreen({
  courseId,
  onBack,
  onLessonSelect,
}: CourseLessonsScreenProps) {
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(
    new Set(),
  );
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isEnrolled, setIsEnrolled] = useState(false);

  React.useEffect(() => {
    loadProgress();
  }, [courseId]);

  const loadProgress = async () => {
    try {
      // Check if user is enrolled in this course
      const enrolled = await isCourseEnrolled(courseId);
      setIsEnrolled(enrolled);

      if (enrolled) {
        const courseProgress = await getCourseProgress(courseId);
        setProgress(courseProgress);

        // For now, we'll simulate completed lessons based on progress
        const course = courseCatalog.find((c) => c.id === courseId);
        if (course) {
          const completedCount = Math.floor(
            (courseProgress / 100) * course.totalLessons,
          );
          const completed = new Set<string>();
          for (let i = 0; i < completedCount; i++) {
            if (course.lessons[i]) {
              completed.add(course.lessons[i].id);
            }
          }
          setCompletedLessons(completed);
        }
      } else {
        // Not enrolled - show 0 progress and no completed lessons
        setProgress(0);
        setCompletedLessons(new Set());
      }
    } catch (error) {
      console.error("Error loading progress:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLessonComplete = async (lessonId: string) => {
    try {
      await markLessonCompleted(courseId, lessonId);
      setCompletedLessons((prev) => new Set([...prev, lessonId]));

      // Recalculate progress
      const course = courseCatalog.find((c) => c.id === courseId);
      if (course) {
        const newProgress = Math.round(
          ((completedLessons.size + 1) / course.totalLessons) * 100,
        );
        setProgress(newProgress);
      }
    } catch (error) {
      console.error("Error marking lesson complete:", error);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading course...</Text>
      </View>
    );
  }

  const course = courseCatalog.find((c) => c.id === courseId);
  console.log(
    "Course found:",
    course?.title,
    "Lessons count:",
    course?.lessons.length,
  );
  if (!course) {
    return (
      <View style={styles.container}>
        <Text>Course not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.buttonText}>← Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentLessonIndex = Math.floor((progress / 100) * course.totalLessons);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View style={styles.header}>
        <Text style={styles.courseIcon}>{course.icon}</Text>
        <Text style={styles.courseTitle}>{course.title}</Text>
        <Text style={styles.courseMeta}>
          {course.difficulty} • {course.duration} • {course.totalLessons}{" "}
          lessons
        </Text>
      </View>

      <View style={styles.progress}>
        <Text style={styles.progressText}>Progress: {progress}%</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
      </View>

      {course.lessons.map((lesson, index) => {
        const isCompleted = completedLessons.has(lesson.id);
        const isLocked = index > currentLessonIndex && !isCompleted;
        const isCurrent = index === currentLessonIndex && !isCompleted;

        return (
          <TouchableOpacity
            key={lesson.id}
            style={[
              styles.lessonCard,
              isCompleted && styles.lessonCardCompleted,
              isCurrent && styles.lessonCardCurrent,
              isLocked && styles.lessonCardLocked,
            ]}
            onPress={() => {
              if (!isLocked) {
                onLessonSelect(lesson, index);
              } else {
                Alert.alert(
                  "Course Locked",
                  "Please complete payment to access this lesson.",
                );
              }
            }}
            disabled={isLocked}
            activeOpacity={0.8}
          >
            <View style={styles.lessonHeader}>
              <View
                style={[
                  styles.lessonNumber,
                  isCompleted && styles.lessonNumberCompleted,
                  isCurrent && styles.lessonNumberCurrent,
                ]}
              >
                {isCompleted
                  ? "✓"
                  : isLocked
                    ? "🔒"
                    : isCurrent
                      ? "👉"
                      : index + 1}
              </View>
              <View style={styles.lessonInfo}>
                <Text style={styles.lessonTitle}>{lesson.title}</Text>
                <Text style={styles.lessonDescription}>
                  {lesson.description}
                </Text>
              </View>
              <Text style={styles.lessonStatus}>
                {isCompleted ? "✅" : isLocked ? "🔒" : isCurrent ? "👉" : "📝"}
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.button, isLocked && styles.buttonDisabled]}
              onPress={() => {
                if (!isLocked) {
                  onLessonSelect(lesson, index);
                } else {
                  Alert.alert(
                    "Course Locked",
                    "Please complete payment to access this lesson.",
                  );
                }
              }}
              disabled={isLocked}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>
                {isCompleted
                  ? "Review Lesson"
                  : isCurrent
                    ? "Continue"
                    : isLocked
                      ? "🔒 Locked"
                      : "Start Lesson"}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        );
      })}

      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>← Back to Courses</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
