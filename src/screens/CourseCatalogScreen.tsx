import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { courseCatalog } from "../data/courseCatalog";
import { isCourseEnrolled } from "../services/enrollmentService";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F4FF",
    padding: 24,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1e293b",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: "#64748b",
    textAlign: "center",
  },
  courseCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  courseHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  courseIcon: {
    fontSize: 48,
    marginRight: 16,
  },
  courseInfo: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 4,
  },
  courseMeta: {
    fontSize: 14,
    color: "#64748b",
  },
  courseDescription: {
    fontSize: 16,
    color: "#475569",
    lineHeight: 24,
    marginBottom: 20,
  },
  courseFeatures: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 20,
  },
  feature: {
    flexDirection: "row",
    alignItems: "center",
    width: "50%",
    marginBottom: 8,
  },
  featureIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  featureText: {
    fontSize: 14,
    color: "#64748b",
  },
  price: {
    fontSize: 28,
    fontWeight: "800",
    color: "#6366F1",
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#6366F1",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 8,
    minWidth: 100,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  viewButton: {
    backgroundColor: "#8B5CF6",
    shadowColor: "#8B5CF6",
  },
  selectButton: {
    backgroundColor: "#F59E0B",
    shadowColor: "#F59E0B",
  },
  payButton: {
    backgroundColor: "#EF4444",
    shadowColor: "#EF4444",
  },
  buttonEnrolled: {
    backgroundColor: "#10B981",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
  },
  buttonDisabled: {
    backgroundColor: "#94a3b8",
    opacity: 0.7,
  },
  buttonSelected: {
    backgroundColor: "#22c55e",
    shadowColor: "#22c55e",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#fff",
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    letterSpacing: 0.5,
  },
  paymentButton: {
    backgroundColor: "#6366F1",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 8,
    minWidth: 100,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  note: {
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
    marginTop: 24,
    fontStyle: "italic",
  },
});

interface CourseCatalogScreenProps {
  onCourseSelect: (courseId: string) => void;
  onPaymentRequired: (courseIds: string[]) => void;
}

export default function CourseCatalogScreen({
  onCourseSelect,
  onPaymentRequired,
}: CourseCatalogScreenProps) {
  const [enrolledCourses, setEnrolledCourses] = useState<Set<string>>(
    new Set(),
  );
  const [selectedCourses, setSelectedCourses] = useState<Set<string>>(
    new Set(),
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkEnrollments();
  }, []);

  const checkEnrollments = async () => {
    try {
      const enrollments = await Promise.all(
        courseCatalog.map(async (course) => ({
          courseId: course.id,
          isEnrolled: await isCourseEnrolled(course.id),
        })),
      );

      const enrolled = new Set(
        enrollments.filter((e) => e.isEnrolled).map((e) => e.courseId),
      );

      setEnrolledCourses(enrolled);
    } catch (error) {
      console.error("Error checking enrollments:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCoursePress = async (course: any) => {
    const isEnrolled = enrolledCourses.has(course.id);

    if (course.price === 0) {
      // Free course - direct access
      onCourseSelect(course.id);
    } else if (isEnrolled) {
      // Already enrolled - go to lessons
      onCourseSelect(course.id);
    } else {
      // Paid course - handle selection
      if (selectedCourses.has(course.id)) {
        // Remove from selection
        const newSelection = new Set(selectedCourses);
        newSelection.delete(course.id);
        setSelectedCourses(newSelection);
      } else {
        // Add to selection
        const newSelection = new Set(selectedCourses);
        newSelection.add(course.id);
        setSelectedCourses(newSelection);
      }
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading courses...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Course Catalog</Text>
        <Text style={styles.subtitle}>Choose your learning adventure!</Text>
      </View>

      {courseCatalog.map((course) => {
        const isEnrolled = enrolledCourses.has(course.id);

        return (
          <TouchableOpacity
            key={course.id}
            style={styles.courseCard}
            onPress={() => handleCoursePress(course)}
            activeOpacity={0.8}
            disabled={false}
          >
            <View style={styles.courseHeader}>
              <Text style={styles.courseIcon}>{course.icon}</Text>
              <View style={styles.courseInfo}>
                <Text style={styles.courseTitle}>{course.title}</Text>
                <Text style={styles.courseMeta}>
                  {course.difficulty} • {course.duration} •{" "}
                  {course.totalLessons} lessons
                </Text>
              </View>
            </View>

            <Text style={styles.courseDescription}>{course.description}</Text>

            <View style={styles.courseFeatures}>
              <View style={styles.feature}>
                <Text style={styles.featureIcon}>📚</Text>
                <Text style={styles.featureText}>
                  {course.totalLessons} lessons
                </Text>
              </View>
              <View style={styles.feature}>
                <Text style={styles.featureIcon}>🎯</Text>
                <Text style={styles.featureText}>Step-by-step</Text>
              </View>
              <View style={styles.feature}>
                <Text style={styles.featureIcon}>💻</Text>
                <Text style={styles.featureText}>Hands-on</Text>
              </View>
              <View style={styles.feature}>
                <Text style={styles.featureIcon}>🏆</Text>
                <Text style={styles.featureText}>Certificate</Text>
              </View>
            </View>

            <Text style={styles.price}>
              {course.price === 0
                ? "FREE"
                : `₦${course.price.toLocaleString()}`}
            </Text>

            {course.price > 0 && (
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginBottom: 12,
                  gap: 8,
                }}
              >
                {/* View Lessons Button */}
                <TouchableOpacity
                  style={[
                    styles.button,
                    styles.viewButton,
                    isEnrolled && styles.buttonEnrolled,
                  ]}
                  onPress={() => {
                    // Always allow viewing lessons (locked or unlocked)
                    onCourseSelect(course.id);
                  }}
                  activeOpacity={0.8}
                >
                  <Text style={styles.buttonText}>
                    {isEnrolled
                      ? "View Lessons →"
                      : course.price === 0
                        ? "Start Free →"
                        : "👁 View"}
                  </Text>
                </TouchableOpacity>

                {/* Select Button */}
                <TouchableOpacity
                  style={[
                    styles.button,
                    styles.selectButton,
                    selectedCourses.has(course.id) && styles.buttonSelected,
                  ]}
                  onPress={() => {
                    if (isEnrolled || course.price === 0) {
                      onCourseSelect(course.id);
                    } else {
                      // Toggle selection
                      if (selectedCourses.has(course.id)) {
                        // Remove from selection
                        const newSelection = new Set(selectedCourses);
                        newSelection.delete(course.id);
                        setSelectedCourses(newSelection);
                      } else {
                        // Add to selection
                        setSelectedCourses((prevSelection) => {
                          const newSelection = new Set(prevSelection);
                          newSelection.add(course.id);
                          return newSelection;
                        });
                      }
                    }
                  }}
                  activeOpacity={0.8}
                  disabled={isEnrolled || course.price === 0}
                >
                  <Text style={styles.buttonText}>
                    {isEnrolled
                      ? "Continue Learning →"
                      : course.price === 0
                        ? "Start Free →"
                        : selectedCourses.has(course.id)
                          ? "✓ Selected"
                          : "⬜ Select"}
                  </Text>
                </TouchableOpacity>

                {/* Payment Button */}
                <TouchableOpacity
                  style={[styles.button, styles.payButton]}
                  onPress={() => {
                    if (isEnrolled || course.price === 0) {
                      onCourseSelect(course.id);
                    } else {
                      // Go to payment for this single course
                      onPaymentRequired([course.id]);
                    }
                  }}
                  activeOpacity={0.8}
                  disabled={isEnrolled || course.price === 0}
                >
                  <Text style={styles.buttonText}>
                    {isEnrolled
                      ? "Continue Learning →"
                      : course.price === 0
                        ? "Start Free →"
                        : "💳 Pay Now"}
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {course.price === 0 && (
              <TouchableOpacity
                style={[styles.button, isEnrolled && styles.buttonEnrolled]}
                onPress={() => onCourseSelect(course.id)}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonText}>
                  {isEnrolled ? "Continue Learning →" : "Start Free →"}
                </Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        );
      })}

      <Text style={styles.note}>
        Each course includes 12 detailed lessons, hands-on projects, and a
        certificate of completion.
      </Text>

      {selectedCourses.size > 0 && (
        <TouchableOpacity
          style={styles.paymentButton}
          onPress={() => onPaymentRequired(Array.from(selectedCourses))}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            Pay for {selectedCourses.size} Course
            {selectedCourses.size > 1 ? "s" : ""} →
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}
