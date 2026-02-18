import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import RegistrationScreen from "./src/screens/RegistrationScreen";
import LoginScreen from "./src/screens/LoginScreen";
import CourseCatalogScreen from "./src/screens/CourseCatalogScreen";
import CourseLessonsScreen from "./src/screens/CourseLessonsScreen";
import CourseLessonScreen from "./src/screens/CourseLessonScreen";
import EnhancedPaymentScreen from "./src/components/EnhancedPaymentScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import NotificationsScreen from "./src/screens/NotificationsScreen";
import HamburgerMenu from "./src/components/HamburgerMenu";
import { courseCatalog } from "./src/data/courseCatalog";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type RootStackParamList = {
  Welcome: undefined;
  Registration: undefined;
  Login: undefined;
  CourseCatalog: undefined;
  CourseLessons: { courseId: string };
  CourseLesson: { courseId: string; lessonIndex: number };
  EnhancedPayment: { courseIds: string[] };
  Profile: undefined;
  Notifications: undefined;
  Certificate: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationRef = React.createRef<any>();

function RootNavigator() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState<{
    email: string;
    name: string;
  } | null>(null);
  const [showHamburgerMenu, setShowHamburgerMenu] = useState(false);

  useEffect(() => {
    checkLoginStatus();
  }, []);

  useEffect(() => {
    console.log("isLoggedIn state changed:", isLoggedIn);
    console.log("userData state changed:", userData);
  }, [isLoggedIn, userData]);

  const checkLoginStatus = async () => {
    try {
      const storedUserData = await AsyncStorage.getItem("userData");
      if (storedUserData) {
        setUserData(JSON.parse(storedUserData));
        setIsLoggedIn(true);
      }
    } catch (error) {
      console.error("Error checking login status:", error);
    }
  };

  const handleRegistrationComplete = (user: {
    email: string;
    name: string;
  }) => {
    setUserData(user);
    setIsLoggedIn(true);
  };

  const handleLoginComplete = (user: { email: string; name: string }) => {
    setUserData(user);
    setIsLoggedIn(true);
  };

  const handleLogout = async () => {
    console.log("handleLogout called in App.tsx");
    try {
      // Clear all user-related data
      console.log("Clearing AsyncStorage data...");
      await AsyncStorage.multiRemove([
        "userData",
        "enrolledCourses",
        "completedLessons",
        "notifications",
      ]);
      console.log("AsyncStorage data cleared");
      setUserData(null);
      console.log("userData set to null");
      setIsLoggedIn(false);
      console.log("isLoggedIn set to false");
      setShowHamburgerMenu(false);
      console.log("hamburger menu closed");
      console.log("User logged out successfully");
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  return (
    <NavigationContainer ref={navigationRef}>
      <StatusBar barStyle="light-content" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: "#6366F1" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "700", fontSize: 18 },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: "#F0F4FF" },
          animation: "slide_from_right",
        }}
      >
        {isLoggedIn ? (
          <>
            <Stack.Screen
              name="CourseCatalog"
              options={{
                title: "Course Catalog",
                headerLeft: () => (
                  <TouchableOpacity
                    onPress={() => setShowHamburgerMenu(true)}
                    style={{ marginLeft: 15 }}
                  >
                    <Ionicons name="menu" size={24} color="#fff" />
                  </TouchableOpacity>
                ),
              }}
            >
              {({ navigation }) => (
                <CourseCatalogScreen
                  onCourseSelect={async (courseId: string) => {
                    console.log("Course selected:", courseId);
                    const course = courseCatalog.find((c) => c.id === courseId);
                    console.log(
                      "Course found:",
                      course?.title,
                      "Price:",
                      course?.price,
                    );
                    if (course) {
                      if (course.price === 0) {
                        console.log("Free course - enrolling...");
                        const { enrollInFreeCourse } =
                          await import("./src/services/enrollmentService");
                        await enrollInFreeCourse(courseId, course.title);
                        navigation.navigate("CourseLessons", { courseId });
                      } else {
                        console.log("Paid course - navigating to lessons...");
                        navigation.navigate("CourseLessons", { courseId });
                      }
                    }
                  }}
                  onPaymentRequired={(courseIds: string[]) => {
                    navigation.navigate("EnhancedPayment", { courseIds });
                  }}
                />
              )}
            </Stack.Screen>
            <Stack.Screen
              name="CourseLessons"
              options={{ title: "Course Lessons" }}
            >
              {({ route, navigation }) => (
                <CourseLessonsScreen
                  courseId={route.params.courseId}
                  onBack={() => navigation.goBack()}
                  onLessonSelect={(lesson, lessonIndex) => {
                    navigation.navigate("CourseLesson", {
                      courseId: route.params.courseId,
                      lessonIndex,
                    });
                  }}
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="CourseLesson" options={{ title: "Lesson" }}>
              {({ route, navigation }) => (
                <CourseLessonScreen
                  courseId={route.params.courseId}
                  lessonIndex={route.params.lessonIndex}
                  key={`${route.params.courseId}-${route.params.lessonIndex}`}
                  onBack={() => navigation.goBack()}
                  onComplete={() => {
                    console.log("=== LESSON COMPLETE CALLED ===", {
                      courseId: route.params.courseId,
                      lessonIndex: route.params.lessonIndex,
                    });

                    const course = courseCatalog.find(
                      (c) => c.id === route.params.courseId,
                    );

                    console.log("Course found:", {
                      course: course?.title,
                      totalLessons: course?.lessons?.length,
                      currentLessonIndex: route.params.lessonIndex,
                      isLastLesson:
                        route.params.lessonIndex >=
                        (course?.lessons?.length || 0) - 1,
                    });

                    if (
                      course &&
                      route.params.lessonIndex < course.lessons.length - 1
                    ) {
                      // Navigate to next lesson
                      console.log(
                        "Navigating to next lesson:",
                        route.params.lessonIndex + 1,
                      );
                      navigation.navigate("CourseLesson", {
                        courseId: route.params.courseId,
                        lessonIndex: route.params.lessonIndex + 1,
                      });
                    } else {
                      // Last lesson completed, go back to lessons list
                      console.log(
                        "Last lesson completed, going back to lessons list",
                      );
                      navigation.goBack();
                    }
                  }}
                />
              )}
            </Stack.Screen>
            <Stack.Screen
              name="EnhancedPayment"
              options={{ title: "Payment Options" }}
            >
              {({ route, navigation }) => (
                <EnhancedPaymentScreen
                  courseIds={route.params.courseIds}
                  onBack={() => navigation.goBack()}
                  onPaymentSuccess={() => {
                    if (route.params.courseIds.length > 0) {
                      navigation.navigate("CourseLessons", {
                        courseId: route.params.courseIds[0],
                      });
                    } else {
                      navigation.goBack();
                    }
                  }}
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="Profile" options={{ headerShown: false }}>
              {({ navigation }) => (
                <ProfileScreen
                  userData={userData}
                  onBack={() => navigation.goBack()}
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="Notifications" options={{ headerShown: false }}>
              {({ navigation }) => (
                <NotificationsScreen onBack={() => navigation.goBack()} />
              )}
            </Stack.Screen>
          </>
        ) : (
          <>
            <Stack.Screen name="Welcome" options={{ headerShown: false }}>
              {({ navigation }) => (
                <WelcomeScreen
                  onGetStarted={() => navigation.navigate("Registration")}
                  onLogin={() => navigation.navigate("Login")}
                  onParentSettings={() =>
                    console.log("Parent settings clicked")
                  }
                />
              )}
            </Stack.Screen>
            <Stack.Screen
              name="Registration"
              options={{ title: "Create Account" }}
            >
              {({ navigation }) => (
                <RegistrationScreen
                  onRegistrationComplete={handleRegistrationComplete}
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="Login" options={{ title: "Login" }}>
              {({ navigation }) => (
                <LoginScreen
                  onLoginComplete={handleLoginComplete}
                  onGoToRegister={() => navigation.navigate("Registration")}
                />
              )}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>

      <HamburgerMenu
        isVisible={showHamburgerMenu}
        onClose={() => setShowHamburgerMenu(false)}
        userData={userData}
        onLogout={handleLogout}
        onProfilePress={() => {
          setShowHamburgerMenu(false);
          navigationRef.current?.navigate("Profile");
        }}
        onNotificationsPress={() => {
          setShowHamburgerMenu(false);
          navigationRef.current?.navigate("Notifications");
        }}
      />
    </NavigationContainer>
  );
}

export default function App() {
  return <RootNavigator />;
}
