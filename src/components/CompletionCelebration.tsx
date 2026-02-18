import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

interface CompletionCelebrationProps {
  stageTitle: string;
  topic: string;
  score: number;
  totalQuestions: number;
  stageIndex: number;
  onNext: () => void;
  onProject: () => void;
  isFinalStage?: boolean;
}

const motivationalMessages = [
  "🌟 Amazing work! You're becoming a coding wizard!",
  "🚀 Fantastic! Your coding skills are skyrocketing!",
  "💡 Brilliant! You're thinking like a developer!",
  "⭐ Excellent! You're mastering the concepts!",
  "🎯 Perfect! You're ready for the next challenge!",
  "🏆 Outstanding! You're on your way to becoming a pro!",
];

const performanceFeedback = (score: number, totalQuestions: number): string => {
  const percentage = (score / totalQuestions) * 100;
  if (percentage === 100) return "Perfect score! You nailed every question! 🎯";
  if (percentage >= 90)
    return "Excellent work! You're understanding this really well! ⭐";
  if (percentage >= 80) return "Great job! You're getting the hang of this! 🌟";
  if (percentage >= 70)
    return "Good work! Keep practicing and you'll master this! 💪";
  return "You're learning! Review the material and try again! 📚";
};

const nextSteps = (topic: string, isFinal: boolean): string[] => {
  if (isFinal) {
    return [
      "🎓 Congratulations! You've completed the entire course!",
      "🏆 You're now ready to build your own projects!",
      "💻 Try building a personal website or portfolio",
      "🚀 Explore advanced topics and keep learning!",
    ];
  }

  const topicSteps: Record<string, string[]> = {
    HTML: [
      "🌐 You can now create basic web pages!",
      "📝 Try building a simple About Me page",
      "🎨 Add images and links to your page",
      "📱 Make it mobile-friendly!",
    ],
    CSS: [
      "🎨 You can style your web pages beautifully!",
      "🌈 Try adding colors and gradients",
      "📱 Create responsive layouts",
      "✨ Add animations and transitions!",
    ],
    JavaScript: [
      "⚡ You can add interactivity to your pages!",
      "🎮 Try building a simple game",
      "📊 Create interactive forms",
      "🔍 Add search functionality!",
    ],
    "React.js": [
      "⚛️ You can build modern web apps!",
      "🧩 Create reusable components",
      "🔄 Build a to-do list app",
      "📱 Make a mobile-friendly app!",
    ],
    Angular: [
      "🅰️ You can build enterprise apps!",
      "🏢 Create a data dashboard",
      "🔐 Add authentication",
      "📊 Build a reporting system!",
    ],
    "Next.js": [
      "▲ You can build full-stack apps!",
      "🚀 Create a blog with SSR",
      "📱 Build an e-commerce site",
      "🔌 Add API integrations!",
    ],
    "Node.js": [
      "💚 You can build backend systems!",
      "🗄️ Create a REST API",
      "💾 Build a database system",
      "🔐 Add user authentication!",
    ],
  };

  return topicSteps[topic] || ["Keep learning and practicing! 📚"];
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F4FF",
    padding: 24,
  },
  celebration: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  trophy: {
    fontSize: 60,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#6366F1",
    textAlign: "center",
    marginBottom: 8,
  },
  message: {
    fontSize: 18,
    color: "#10B981",
    textAlign: "center",
    fontWeight: "600",
    marginBottom: 24,
  },
  score: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1e293b",
    marginBottom: 8,
  },
  scoreLabel: {
    fontSize: 16,
    color: "#64748b",
    marginBottom: 24,
  },
  section: {
    width: "100%",
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 12,
  },
  feedback: {
    fontSize: 16,
    color: "#64748b",
    lineHeight: 24,
    marginBottom: 16,
  },
  nextStep: {
    backgroundColor: "#F8FAFC",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: "#6366F1",
  },
  nextStepText: {
    fontSize: 15,
    color: "#1e293b",
  },
  button: {
    backgroundColor: "#6366F1",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  buttonSecondary: {
    backgroundColor: "#10B981",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
});

export default function CompletionCelebration({
  stageTitle,
  topic,
  score,
  totalQuestions,
  stageIndex,
  onNext,
  onProject,
  isFinalStage = false,
}: CompletionCelebrationProps) {
  const motivationalMessage =
    motivationalMessages[
      Math.floor(Math.random() * motivationalMessages.length)
    ];
  const feedback = performanceFeedback(score, totalQuestions);
  const steps = nextSteps(topic, isFinalStage);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View style={styles.celebration}>
        <Text style={styles.trophy}>🏆</Text>
        <Text style={styles.title}>{stageTitle}</Text>
        <Text style={styles.message}>{motivationalMessage}</Text>

        <View style={styles.score}>
          <Text style={styles.scoreLabel}>YOUR SCORE</Text>
          <Text>
            {score}/{totalQuestions}
          </Text>
        </View>

        <Text style={styles.feedback}>{feedback}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🚀 What's Next?</Text>
          {steps.map((step, index) => (
            <View key={index} style={styles.nextStep}>
              <Text style={styles.nextStepText}>{step}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={onNext}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {isFinalStage ? "View Certificate 🎓" : "Continue Learning →"}
          </Text>
        </TouchableOpacity>

        {!isFinalStage && (
          <TouchableOpacity
            style={[styles.button, styles.buttonSecondary]}
            onPress={onProject}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>📝 Build a Project</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}
