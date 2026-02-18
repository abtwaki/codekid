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
import { enrollInCourse, COURSE_PRICE } from "../services/enrollmentService";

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
    fontSize: 28,
    fontWeight: "800",
    color: "#1e293b",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
  },
  section: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 16,
  },
  courseItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  courseIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  courseInfo: {
    flex: 1,
  },
  courseName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e293b",
  },
  coursePrice: {
    fontSize: 14,
    color: "#64748b",
  },
  paymentOption: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#e2e8f0",
  },
  selectedOption: {
    borderColor: "#6366F1",
    backgroundColor: "#EEF2FF",
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 8,
  },
  optionDescription: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 12,
  },
  optionPrice: {
    fontSize: 24,
    fontWeight: "800",
    color: "#6366F1",
    textAlign: "center",
    marginBottom: 16,
  },
  savings: {
    fontSize: 14,
    color: "#10B981",
    textAlign: "center",
    fontStyle: "italic",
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
  backButton: {
    backgroundColor: "#64748b",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  selectedCourses: {
    backgroundColor: "#f0fdf4",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  selectedCoursesTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#166534",
    marginBottom: 8,
  },
});

interface EnhancedPaymentScreenProps {
  courseIds: string[];
  onBack: () => void;
  onPaymentSuccess: () => void;
}

export default function EnhancedPaymentScreen({
  courseIds,
  onBack,
  onPaymentSuccess,
}: EnhancedPaymentScreenProps) {
  const [selectedPaymentOption, setSelectedPaymentOption] = useState<
    "single" | "all"
  >("single");
  const [processing, setProcessing] = useState(false);

  const selectedCourses = courseCatalog.filter((course) =>
    courseIds.includes(course.id),
  );
  const singleCoursePrice = selectedCourses[0]?.price || 0;
  const bundlePrice = selectedCourses.length * singleCoursePrice * 0.8; // 20% discount for bundle
  const allCoursesPrice =
    courseCatalog.filter((c) => c.price > 0).length * COURSE_PRICE * 0.9; // 10% discount for all courses

  const handlePayment = async (paymentMethod: string) => {
    setProcessing(true);

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Enroll in selected courses
      for (const courseId of courseIds) {
        const course = selectedCourses.find((c) => c.id === courseId);
        if (course) {
          await enrollInCourse(courseId, course.title, paymentMethod);
        }
      }

      Alert.alert(
        "Payment Successful! 🎉",
        `You now have access to ${courseIds.length} course(s)!`,
      );
      onPaymentSuccess();
    } catch (error) {
      Alert.alert("Payment Failed", "Something went wrong. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Choose Your Plan</Text>
        <Text style={styles.subtitle}>
          Select the best payment option for your learning journey
        </Text>
      </View>

      {/* Selected Courses Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📚 Selected Courses</Text>
        <View style={styles.selectedCourses}>
          <Text style={styles.selectedCoursesTitle}>
            You've selected {courseIds.length} course(s):
          </Text>
          {selectedCourses.map((course) => (
            <View key={course.id} style={styles.courseItem}>
              <Text style={styles.courseIcon}>{course.icon}</Text>
              <View style={styles.courseInfo}>
                <Text style={styles.courseName}>{course.title}</Text>
                <Text style={styles.coursePrice}>
                  ₦{course.price.toLocaleString()}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Payment Options */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💳 Payment Options</Text>

        {/* Single Course Option */}
        <TouchableOpacity
          style={[
            styles.paymentOption,
            selectedPaymentOption === "single" && styles.selectedOption,
          ]}
          onPress={() => setSelectedPaymentOption("single")}
          activeOpacity={0.8}
        >
          <Text style={styles.optionTitle}>Single Course</Text>
          <Text style={styles.optionDescription}>
            Pay for one course at a time
          </Text>
          <Text style={styles.optionPrice}>
            ₦{singleCoursePrice.toLocaleString()}
          </Text>
        </TouchableOpacity>

        {/* Bundle Option */}
        {courseIds.length > 1 && (
          <TouchableOpacity
            style={[
              styles.paymentOption,
              selectedPaymentOption === "bundle" && styles.selectedOption,
            ]}
            onPress={() => setSelectedPaymentOption("bundle")}
            activeOpacity={0.8}
          >
            <Text style={styles.optionTitle}>Multiple Courses</Text>
            <Text style={styles.optionDescription}>
              Get {courseIds.length} courses with 10% discount
            </Text>
            <Text style={styles.optionPrice}>
              ₦{(courseIds.length * singleCoursePrice * 0.9).toLocaleString()}
            </Text>
            <Text style={styles.savings}>
              Save ₦
              {(
                courseIds.length * singleCoursePrice -
                courseIds.length * singleCoursePrice * 0.9
              ).toLocaleString()}
              !
            </Text>
          </TouchableOpacity>
        )}

        {/* All Courses Option */}
        <TouchableOpacity
          style={[
            styles.paymentOption,
            selectedPaymentOption === "all" && styles.selectedOption,
          ]}
          onPress={() => setSelectedPaymentOption("all")}
          activeOpacity={0.8}
        >
          <Text style={styles.optionTitle}>All Courses Access</Text>
          <Text style={styles.optionDescription}>
            Get ALL paid courses with 50% discount
          </Text>
          <Text style={styles.optionPrice}>
            ₦{allCoursesPrice.toLocaleString()}
          </Text>
          <Text style={styles.savings}>
            Save ₦
            {(
              courseCatalog.filter((c) => c.price > 0).length * COURSE_PRICE -
              allCoursesPrice
            ).toLocaleString()}
            !
          </Text>
        </TouchableOpacity>
      </View>

      {/* Payment Methods */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💳 Choose Payment Method</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handlePayment("Card")}
          disabled={processing}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {processing ? "Processing..." : `Pay with Card 💳`}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handlePayment("Bank Transfer")}
          disabled={processing}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {processing ? "Processing..." : `Pay with Bank 🏦`}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handlePayment("USSD")}
          disabled={processing}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {processing ? "Processing..." : `Pay with USSD 📱`}
          </Text>
        </TouchableOpacity>
      </View>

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
