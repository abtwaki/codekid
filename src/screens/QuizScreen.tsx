import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import type { QuizQuestion } from "../types/course";
import CompletionCelebration from "../components/CompletionCelebration";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  progress: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 20,
  },
  questionBlock: {
    marginBottom: 28,
  },
  question: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 14,
  },
  option: {
    backgroundColor: "#f8fafc",
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: "transparent",
  },
  optionSelected: {
    borderColor: "#6366F1",
    backgroundColor: "#EEF2FF",
  },
  optionCorrect: {
    borderColor: "#22c55e",
    backgroundColor: "#f0fdf4",
  },
  optionWrong: {
    borderColor: "#ef4444",
    backgroundColor: "#fef2f2",
  },
  optionText: {
    fontSize: 16,
    color: "#1e293b",
  },
  submit: {
    backgroundColor: "#6366F1",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 16,
  },
  submitText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
  result: {
    marginTop: 24,
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
  },
  resultPass: {
    backgroundColor: "#f0fdf4",
  },
  resultFail: {
    backgroundColor: "#fef2f2",
  },
  resultTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 8,
  },
  resultPassTitle: { color: "#166534" },
  resultFailTitle: { color: "#b91c1c" },
  resultScore: {
    fontSize: 18,
    color: "#64748b",
    marginBottom: 16,
  },
  resultMessage: {
    fontSize: 16,
    color: "#475569",
    textAlign: "center",
  },
  nextButton: {
    backgroundColor: "#22c55e",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 20,
    width: "100%",
  },
  retryButton: {
    backgroundColor: "#6366F1",
    marginTop: 12,
  },
});

const PASS_THRESHOLD = 70; // 70% to pass

export default function QuizScreen({
  questions,
  stageId,
  onPass,
  onFail,
  stageTitle,
  topic,
}: {
  questions: QuizQuestion[];
  stageId: string;
  onPass: (score: number) => void;
  onFail: () => void;
  stageTitle?: string;
  topic?: string;
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);

  const allAnswered = questions.every((_, i) => answers[i] !== undefined);
  const correct = questions.reduce(
    (acc, q, i) => acc + (answers[i] === q.correctIndex ? 1 : 0),
    0,
  );
  const percent = questions.length
    ? Math.round((correct / questions.length) * 100)
    : 0;

  const handleSubmit = () => {
    if (!allAnswered) return;
    setScore(percent);
    setSubmitted(true);
    if (percent >= PASS_THRESHOLD) {
      setShowCelebration(true);
    }
  };

  const handleContinue = () => {
    onPass(percent);
  };

  const handleBackToQuiz = () => {
    setShowCelebration(false);
  };

  const passed = percent >= PASS_THRESHOLD;

  return (
    <>
      {showCelebration ? (
        <CompletionCelebration
          stageTitle={stageTitle || "Quiz Completed!"}
          topic={topic || "Coding"}
          score={correct}
          totalQuestions={questions.length}
          stageIndex={0} // Will be updated with actual stage index
          onNext={handleContinue}
          onProject={() => {
            // Navigate to project builder
            console.log("Navigate to project builder for stage");
          }}
        />
      ) : (
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          <Text style={styles.progress}>
            Question {Object.keys(answers).length} of {questions.length}
          </Text>

          {questions.map((q, qIndex) => (
            <View key={q.id} style={styles.questionBlock}>
              <Text style={styles.question}>
                {qIndex + 1}. {q.question}
              </Text>
              {q.options.map((opt, oIndex) => (
                <TouchableOpacity
                  key={oIndex}
                  style={[
                    styles.option,
                    answers[qIndex] === oIndex &&
                      !submitted &&
                      styles.optionSelected,
                    submitted &&
                      oIndex === q.correctIndex &&
                      styles.optionCorrect,
                    submitted &&
                      answers[qIndex] === oIndex &&
                      oIndex !== q.correctIndex &&
                      styles.optionWrong,
                  ]}
                  onPress={() =>
                    !submitted &&
                    setAnswers((a) => ({ ...a, [qIndex]: oIndex }))
                  }
                  disabled={submitted}
                  activeOpacity={0.8}
                >
                  <Text style={styles.optionText}>{opt}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}

          {!submitted ? (
            <TouchableOpacity
              style={[styles.submit, !allAnswered && { opacity: 0.6 }]}
              onPress={handleSubmit}
              disabled={!allAnswered}
              activeOpacity={0.8}
            >
              <Text style={styles.submitText}>Submit quiz</Text>
            </TouchableOpacity>
          ) : (
            <View
              style={[
                styles.result,
                passed ? styles.resultPass : styles.resultFail,
              ]}
            >
              <Text
                style={[
                  styles.resultTitle,
                  passed ? styles.resultPassTitle : styles.resultFailTitle,
                ]}
              >
                {passed ? "You passed!" : "Not quite"}
              </Text>
              <Text style={styles.resultScore}>Score: {percent}%</Text>
              <Text style={styles.resultMessage}>
                {passed
                  ? "You can move on to the next lesson. Great job!"
                  : "You need 70% to pass. Review the lesson and try again."}
              </Text>
              {passed ? (
                <TouchableOpacity
                  style={styles.nextButton}
                  onPress={() => setShowCelebration(true)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.submitText}>View Celebration 🎉</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={[styles.nextButton, styles.retryButton]}
                  onPress={onFail}
                  activeOpacity={0.8}
                >
                  <Text style={styles.submitText}>Try again</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </ScrollView>
      )}
    </>
  );
}
