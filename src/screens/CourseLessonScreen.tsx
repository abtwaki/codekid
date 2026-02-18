import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { courseCatalog } from "../data/courseCatalog";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { markLessonCompleted } from "../services/enrollmentService";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1e293b",
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: "#64748b",
    marginBottom: 16,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
    color: "#374151",
    marginBottom: 32,
  },
  exercise: {
    backgroundColor: "#F0F4FF",
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  exerciseTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 12,
  },
  exerciseInstructions: {
    fontSize: 16,
    color: "#64748b",
    marginBottom: 16,
  },
  option: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: "#e2e8f0",
  },
  optionSelected: {
    borderColor: "#6366F1",
    backgroundColor: "#EEF2FF",
  },
  optionText: {
    fontSize: 16,
    color: "#1e293b",
  },
  button: {
    backgroundColor: "#6366F1",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  buttonDisabled: {
    backgroundColor: "#94a3b8",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
  quizSection: {
    backgroundColor: "#fef3c7",
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  quizTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#92400E",
    marginBottom: 12,
  },
  question: {
    fontSize: 16,
    color: "#78350F",
    marginBottom: 16,
  },
  backButton: {
    backgroundColor: "#64748b",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  resultsContainer: {
    backgroundColor: "#f0f9ff",
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: "#0ea5e9",
  },
  scoreTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0c4a6e",
    textAlign: "center",
    marginBottom: 16,
  },
  scoreDisplay: {
    fontSize: 48,
    fontWeight: "900",
    color: "#0369a1",
    textAlign: "center",
    marginBottom: 16,
  },
  remarks: {
    fontSize: 18,
    fontWeight: "600",
    color: "#075985",
    textAlign: "center",
    marginBottom: 24,
  },
  nextCourseButton: {
    backgroundColor: "#10b981",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  retryButton: {
    backgroundColor: "#f59e0b",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
});

interface CourseLessonScreenProps {
  courseId: string;
  lessonIndex: number;
  onBack: () => void;
  onComplete: () => void;
}

export default function CourseLessonScreen({
  courseId,
  lessonIndex,
  onBack,
  onComplete,
}: CourseLessonScreenProps) {
  // Use refs to completely bypass React state persistence
  const selectedAnswerRef = useRef<number | null>(null);
  const showQuizRef = useRef(false);
  const quizCompletedRef = useRef(false);
  const quizSelectedAnswersRef = useRef<number[]>([]); // Separate state for quiz answers
  const showQuizResultsRef = useRef(false);
  const quizScoreRef = useRef<number>(0);
  const quizRemarksRef = useRef<string>("");

  const [, forceUpdate] = useState({}); // Force re-render when state changes

  const course = courseCatalog.find((c) => c.id === courseId);
  if (!course || !course.lessons[lessonIndex]) {
    return (
      <View style={styles.container}>
        <Text>Lesson not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.buttonText}>← Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const lesson = course.lessons[lessonIndex];

  // Force complete state reset using refs (bypasses React state persistence)
  useEffect(() => {
    console.log("=== REF-BASED RESET FOR LESSON ===", {
      courseId,
      lessonIndex,
    });

    // Reset all refs immediately
    selectedAnswerRef.current = null;
    showQuizRef.current = false;
    quizCompletedRef.current = false;
    showQuizResultsRef.current = false;
    quizScoreRef.current = 0;
    quizRemarksRef.current = "";
    // Initialize quiz answers array with proper size
    if (lesson.quiz) {
      quizSelectedAnswersRef.current = new Array(lesson.quiz.length).fill(undefined);
    } else {
      quizSelectedAnswersRef.current = [];
    }

    // Force re-render
    forceUpdate({});

    // Additional delayed reset
    setTimeout(() => {
      selectedAnswerRef.current = null;
      showQuizRef.current = false;
      quizCompletedRef.current = false;
      showQuizResultsRef.current = false;
      quizScoreRef.current = 0;
      quizRemarksRef.current = "";
      // Initialize quiz answers array with proper size again
      if (lesson.quiz) {
        quizSelectedAnswersRef.current = new Array(lesson.quiz.length).fill(undefined);
      } else {
        quizSelectedAnswersRef.current = [];
      }
      forceUpdate({});
      console.log("=== DELAYED REF RESET COMPLETE ===");
    }, 100);
  }, [courseId, lessonIndex]);

  // Helper functions to get current values
  const getSelectedAnswer = () => selectedAnswerRef.current;
  const getShowQuiz = () => showQuizRef.current;
  const getQuizCompleted = () => quizCompletedRef.current;
  const getQuizSelectedAnswers = () => quizSelectedAnswersRef.current;
  const getShowQuizResults = () => showQuizResultsRef.current;
  const getQuizScore = () => quizScoreRef.current;
  const getQuizRemarks = () => quizRemarksRef.current;

  // Function to get next course in catalog
  const getNextCourse = () => {
    const currentIndex = courseCatalog.findIndex((c) => c.id === courseId);
    if (currentIndex !== -1 && currentIndex < courseCatalog.length - 1) {
      return courseCatalog[currentIndex + 1];
    }
    return null;
  };

  // Function to generate remarks based on score
  const generateRemarks = (score: number) => {
    if (score >= 90) return "Outstanding! 🌟 You're a coding genius!";
    if (score >= 80) return "Excellent! 🎉 Keep up the amazing work!";
    if (score >= 70) return "Good job! 👍 You're on the right track!";
    if (score >= 60) return "Not bad! 📚 Keep practicing and you'll improve!";
    return "Keep trying! 💪 Practice makes perfect!";
  };

  // Save lesson progress for resuming later
  const saveLessonProgress = async () => {
    try {
      const progressKey = `@codekid/progress/${courseId}`;
      const currentProgress = {
        courseId,
        lessonIndex,
        lessonId: lesson.id,
        completedAt: new Date().toISOString(),
        exerciseAnswer: getSelectedAnswer(),
        quizAnswers: getQuizSelectedAnswers(),
        quizScore: getQuizScore(),
        quizRemarks: getQuizRemarks(),
      };
      
      await AsyncStorage.setItem(progressKey, JSON.stringify(currentProgress));
      console.log("Lesson progress saved:", currentProgress);
      
      // Also mark lesson as completed in enrollment
      await markLessonCompleted(courseId, lesson.id);
    } catch (error) {
      console.error("Error saving progress:", error);
    }
  };

  // Helper function to set selected answer for exercise
  const handleExerciseSelect = (index: number) => {
    selectedAnswerRef.current = index;
    forceUpdate({});
  };

  const handleExerciseSubmit = () => {
    console.log("Exercise submit clicked", { 
      selectedAnswer: getSelectedAnswer(), 
      correctAnswer: lesson.exercise.correctIndex 
    });
    
    if (getSelectedAnswer() !== null) {
      const isCorrect = getSelectedAnswer() === lesson.exercise.correctIndex;
      console.log("Exercise answer evaluation", { isCorrect, selected: getSelectedAnswer(), correct: lesson.exercise.correctIndex });
      
      if (isCorrect) {
        console.log("CORRECT ANSWER - proceeding to quiz");
        // Direct navigation without alert for better web compatibility
        showQuizRef.current = true;
        forceUpdate({});
      } else {
        console.log("WRONG ANSWER - showing error message");
        // Simple alert for wrong answer
        alert("Not Correct! Please review the material and try again.");
        // Reset selection for retry
        selectedAnswerRef.current = null;
        forceUpdate({});
      }
    } else {
      console.log("NO ANSWER SELECTED");
      alert("Please select an answer before submitting.");
    }
  };

  // Helper function to handle quiz answer selection - ONLY SELECT, NO AUTO-ADVANCE
  const handleQuizSelect = (questionIndex: number, answerIndex: number) => {
    console.log("Quiz answer selected", {
      questionIndex,
      answerIndex,
      currentSelected: getQuizSelectedAnswers(),
    });

    const question = lesson.quiz ? lesson.quiz[questionIndex] : null;
    if (!question) return;

    const isCorrect = answerIndex === question.correctIndex;

    // Show feedback but DO NOT auto-advance to next lesson
    if (isCorrect) {
      Alert.alert("Correct! 🎉", question.explanation || "Great job!");
    } else {
      Alert.alert(
        "Not quite", 
        question.explanation || "Thanks for your response!"
      );
    }

    // Only update the selected answer, do NOT advance to next lesson
    const currentAnswers = getQuizSelectedAnswers();
    currentAnswers[questionIndex] = answerIndex;
    quizSelectedAnswersRef.current = currentAnswers;
    forceUpdate({});
  };

  // Helper function to randomize quiz answers while preserving correct answer
  const randomizeQuiz = (quiz: any[]) => {
    return quiz.map((question) => {
      if (!question.options || question.correctIndex === undefined)
        return question;
      
      // Create array of option indices
      const indices = question.options.map((_: any, index: number) => index);
      
      // Shuffle indices using Fisher-Yates algorithm
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      
      // Find new position of correct answer
      const newCorrectIndex = indices.indexOf(question.correctIndex);
      
      // Reorder options according to shuffled indices
      const shuffledOptions = indices.map((index) => question.options[index]);
      
      return {
        ...question,
        options: shuffledOptions,
        correctIndex: newCorrectIndex,
      };
    });
  };

  // Get randomized quiz for current lesson - memoize to prevent re-randomization
  const randomizedQuiz = lesson.quiz ? randomizeQuiz(lesson.quiz) : [];

  // Check if this is the last lesson of the course
  const isLastLesson = lessonIndex >= course.lessons.length - 1;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{lesson.title}</Text>
        <Text style={styles.description}>{lesson.description}</Text>
      </View>

      <Text style={styles.content}>{lesson.content}</Text>

      {!getShowQuiz() && !getShowQuizResults() && lesson.exercise && (
        <View style={styles.exercise}>
          <Text style={styles.exerciseTitle}>
            📝 Exercise: {lesson.exercise.title}
          </Text>
          <Text style={styles.exerciseInstructions}>
            {lesson.exercise.instructions}
          </Text>

          {lesson.exercise.options?.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.option,
                getSelectedAnswer() === index ? styles.optionSelected : null,
              ]}
              onPress={() => handleExerciseSelect(index)}
              disabled={false}
              activeOpacity={0.8}
            >
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[
              styles.button,
              getSelectedAnswer() === null ? styles.buttonDisabled : null,
            ]}
            onPress={handleExerciseSubmit}
            disabled={getSelectedAnswer() === null}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Submit Exercise</Text>
          </TouchableOpacity>
        </View>
      )}

      {getShowQuiz() && !getShowQuizResults() && randomizedQuiz && (
        <View style={styles.quizSection}>
          <Text style={styles.quizTitle}>🧩 Quick Quiz</Text>
          {randomizedQuiz.map((question, qIndex) => (
            <View key={question.id} style={{ marginBottom: 24 }}>
              <Text style={styles.question}>
                {qIndex + 1}. {question.question}
              </Text>
              {question.options.map((option, oIndex) => (
                <TouchableOpacity
                  key={oIndex}
                  style={[
                    styles.option,
                    getQuizSelectedAnswers()[qIndex] === oIndex ? styles.optionSelected : null,
                  ]}
                  onPress={() => handleQuizSelect(qIndex, oIndex)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.optionText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
          <TouchableOpacity
            style={[
              styles.button,
              getQuizSelectedAnswers().filter((answer) => answer !== undefined)
                .length < randomizedQuiz.length
                ? styles.buttonDisabled
                : null,
            ]}
            onPress={() => {
              const answeredQuestions = getQuizSelectedAnswers().filter(
                (answer) => answer !== undefined,
              ).length;
              
              if (answeredQuestions === randomizedQuiz.length) {
                // Calculate score percentage
                const correctCount = randomizedQuiz.filter((question, qIndex) => {
                  const selectedAnswer = getQuizSelectedAnswers()[qIndex];
                  return selectedAnswer === question.correctIndex;
                }).length;
                
                const scorePercentage = Math.round((correctCount / randomizedQuiz.length) * 100);
                
                // Store quiz results
                quizScoreRef.current = scorePercentage;
                quizRemarksRef.current = generateRemarks(scorePercentage);
                
                // Show quiz results
                showQuizResultsRef.current = true;
                forceUpdate({});
                
                // Save progress
                saveLessonProgress();
                quizCompletedRef.current = true;
              } else {
                Alert.alert(
                  "Please answer all Questions",
                  `Please answer all ${randomizedQuiz.length} questions before submitting. You've answered ${answeredQuestions} questions.`
                );
              }
            }}
            disabled={
              getQuizSelectedAnswers().filter((answer) => answer !== undefined)
                .length < randomizedQuiz.length
            }
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Submit Quiz →</Text>
          </TouchableOpacity>
        </View>
      )}

      {getShowQuizResults() && (
        <View style={styles.resultsContainer}>
          <Text style={styles.scoreTitle}>🎯 Quiz Results</Text>
          <Text style={styles.scoreDisplay}>{getQuizScore()}%</Text>
          <Text style={styles.remarks}>{getQuizRemarks()}</Text>
          
          {getQuizScore() >= 70 ? (
            <>
              {isLastLesson ? (
                <>
                  <TouchableOpacity
                    style={styles.nextCourseButton}
                    onPress={() => {
                      const nextCourse = getNextCourse();
                      if (nextCourse) {
                        Alert.alert(
                          "Course Completed! 🎓",
                          `Congratulations! You've completed ${course.title}. Ready to start ${nextCourse.title}?`,
                          [
                            {
                              text: "Start Next Course",
                              onPress: () => {
                                // Navigate to next course
                                window.location.href = `/course/${nextCourse.id}`;
                              },
                            },
                            {
                              text: "Stay Here",
                              style: "cancel",
                            },
                          ]
                        );
                      } else {
                        Alert.alert(
                          "Congratulations! 🏆",
                          "You've completed all available courses! You're now a web development expert!"
                        );
                      }
                    }}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.buttonText}>
                      {getNextCourse() ? "Start Next Course 🚀" : "All Courses Complete! 🏆"}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={onComplete}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.buttonText}>Review Course</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <TouchableOpacity
                    style={styles.nextCourseButton}
                    onPress={onComplete}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.buttonText}>Continue to Next Lesson →</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => {
                      showQuizResultsRef.current = false;
                      showQuizRef.current = true;
                      forceUpdate({});
                    }}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.buttonText}>Review Quiz</Text>
                  </TouchableOpacity>
                </>
              )}
            </>
          ) : (
            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => {
                showQuizResultsRef.current = false;
                showQuizRef.current = true;
                quizSelectedAnswersRef.current = new Array(lesson.quiz.length).fill(undefined);
                forceUpdate({});
              }}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Retry Quiz 🔄</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>← Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
