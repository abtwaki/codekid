import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F4FF",
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1e293b",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#64748b",
    marginBottom: 32,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#334155",
    marginBottom: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 14,
    color: "#64748b",
  },
  button: {
    backgroundColor: "#6366F1",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  buttonDanger: {
    backgroundColor: "#dc2626",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
  credit: {
    marginTop: 32,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    alignItems: "center",
  },
  creditText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#6366F1",
    textAlign: "center",
  },
});

export default function ParentScreen({
  hasProgress,
  onResetProgress,
}: {
  hasProgress: boolean;
  onResetProgress: () => Promise<void>;
}) {
  const handleReset = () => {
    Alert.alert(
      "Reset progress",
      "This will clear all progress and certificate. The learner will need to pick a new plan and start from the beginning. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            try {
              await onResetProgress();
              Alert.alert(
                "Success",
                "Progress has been reset successfully. You can now start a new learning journey!",
                [{ text: "OK", style: "default" }],
              );
            } catch (error) {
              Alert.alert(
                "Error",
                "Failed to reset progress. Please try again.",
                [{ text: "OK", style: "default" }],
              );
            }
          },
        },
      ],
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <Text style={styles.title}>Parent & settings</Text>
      <Text style={styles.subtitle}>
        Manage progress and learn about this app.
      </Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Progress</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Reset progress</Text>
          <Text style={styles.cardDesc}>
            Clear all saved progress and certificate. The learner can start
            again with a new plan.
          </Text>
          <TouchableOpacity
            style={[styles.button, styles.buttonDanger]}
            onPress={handleReset}
            disabled={!hasProgress}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>
              {hasProgress ? "Reset progress" : "No progress to reset"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.credit}>
        <Text style={styles.creditText}>
          App and training courtesy TABSSOFT
        </Text>
        <Text
          style={[
            styles.creditText,
            { fontWeight: "400", color: "#64748b", marginTop: 8 },
          ]}
        >
          CodeKid • Curriculum from freeCodeCamp
        </Text>
      </View>
    </ScrollView>
  );
}
