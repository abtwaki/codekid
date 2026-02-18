import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6366F1",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  iconContainer: {
    marginBottom: 32,
    alignItems: "center",
  },
  computer: {
    width: 120,
    height: 80,
    backgroundColor: "#fff",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  screen: {
    width: 100,
    height: 60,
    backgroundColor: "#1F2937",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  codeLines: {
    flexDirection: "column",
    alignItems: "flex-start",
  },
  codeLine: {
    color: "#10B981",
    fontSize: 8,
    fontWeight: "600",
    marginVertical: 1,
  },
  kids: {
    position: "absolute",
    bottom: -20,
    flexDirection: "row",
  },
  kid: {
    width: 20,
    height: 25,
    backgroundColor: "#FBBF24",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 8,
  },
  kidHead: {
    width: 12,
    height: 12,
    backgroundColor: "#FCD34D",
    borderRadius: 6,
    marginBottom: 2,
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
    marginBottom: 48,
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 25,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  loginButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#fff",
    marginBottom: 32,
  },
  loginButtonText: {
    color: "#fff",
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#6366F1",
  },
  footer: {
    position: "absolute",
    bottom: 40,
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
    textAlign: "center",
  },
  footerSecondLine: {
    position: "absolute",
    bottom: 24,
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
    textAlign: "center",
  },
  parentSettingsLink: {
    marginTop: 40,
    alignSelf: "center",
  },
});

const linkStyle = { ...StyleSheet.flatten(styles.footer), marginTop: 16 };

export default function WelcomeScreen({
  onGetStarted,
  onLogin,
  onParentSettings,
}: {
  onGetStarted: () => void;
  onLogin: () => void;
  onParentSettings: () => void;
}) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <View style={styles.computer}>
          <View style={styles.screen}>
            <View style={styles.codeLines}>
              <Text style={styles.codeLine}>{"<html>"}</Text>
              <Text style={styles.codeLine}> {"<body>"}</Text>
              <Text style={styles.codeLine}>
                {" "}
                {"<h1>"}Hello{"</h1>"}
              </Text>
              <Text style={styles.codeLine}> {"</body>"}</Text>
              <Text style={styles.codeLine}>{"</html>"}</Text>
            </View>
          </View>
          <View style={styles.kids}>
            <View style={styles.kid}>
              <View style={styles.kidHead} />
            </View>
            <View style={styles.kid}>
              <View style={styles.kidHead} />
            </View>
          </View>
        </View>
      </View>
      <Text style={styles.title}>CodeKid</Text>
      <Text style={styles.subtitle}>
        Learn HTML, CSS, React & more{"\n"}the fun way!
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={onGetStarted}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.button, styles.loginButton]}
        onPress={onLogin}
        activeOpacity={0.8}
      >
        <Text style={[styles.buttonText, styles.loginButtonText]}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={onParentSettings}
        style={styles.parentSettingsLink}
      >
        <Text style={linkStyle}>Parent / Settings</Text>
      </TouchableOpacity>
      <Text style={styles.footer}>
        App and training courtesy TABSSOFT Global Technology Limited
      </Text>
      <Text style={styles.footerSecondLine}>Curriculum from freeCodeCamp</Text>
    </View>
  );
}
