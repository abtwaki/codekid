import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import RegistrationScreen from "./src/screens/RegistrationScreen";
import LoginScreen from "./src/screens/LoginScreen";
import CourseCatalogScreen from "./src/screens/CourseCatalogScreen";
import CourseLessonsScreen from "./src/screens/CourseLessonsScreen";
import CourseLessonScreen from "./src/screens/CourseLessonScreen";
import EnhancedPaymentScreen from "./src/components/EnhancedPaymentScreen";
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
  Certificate: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState<{ email: string; name: string } | null>(null);

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const storedUserData = await AsyncStorage.getItem('userData');
      if (storedUserData) {
        setUserData(JSON.parse(storedUserData));
        setIsLoggedIn(true);
      }
    } catch (error) {
      console.error('Error checking login status:', error);
    }
  };

  const handleRegistrationComplete = (user: { email: string; name: string }) => {
    setUserData(user);
    setIsLoggedIn(true);
  };

  const handleLoginComplete = (user: { email: string; name: string }) => {
    setUserData(user);
    setIsLoggedIn(true);
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('userData');
      setUserData(null);
      setIsLoggedIn(false);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <NavigationContainer>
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
            <Stack.Screen name="CourseCatalog" options={{ title: "Course Catalog" }}>
              {({ navigation }) => (
                <CourseCatalogScreen
                  onCourseSelect={async (courseId) => {
                    const course = courseCatalog.find((c) => c.id === courseId);
                    if (course) {
                      if (course.price === 0) {
                        const { enrollInFreeCourse } =
                          await import("./src/services/enrollmentService");
                        await enrollInFreeCourse(courseId, course.title);
                        navigation.navigate("CourseLessons", { courseId });
                      } else {
                        navigation.navigate("CourseLessons", { courseId });
                      }
                    }
                  }}
                  onPaymentRequired={(courseIds) => {
                    navigation.navigate("EnhancedPayment", { courseIds });
                  }}
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="CourseLessons" options={{ title: "Course Lessons" }}>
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
                  onBack={() => navigation.goBack()}
                  onComplete={() => {
                    navigation.goBack();
                  }}
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="EnhancedPayment" options={{ title: "Payment Options" }}>
              {({ route, navigation }) => (
                <EnhancedPaymentScreen
                  courseIds={route.params.courseIds}
                  onBack={() => navigation.goBack()}
                  onPaymentSuccess={() => {
                    if (route.params.courseIds.length > 0) {
                      navigation.navigate("CourseLessons", { 
                        courseId: route.params.courseIds[0] 
                      });
                    } else {
                      navigation.goBack();
                    }
                  }}
                />
              )}
            </Stack.Screen>
          </>
        ) : (
          <>
            <Stack.Screen name="Welcome" options={{ headerShown: false }}>
              {({ navigation }) => (
                <WelcomeScreen
                  onGetStarted={() => navigation.navigate("Registration")}
                />
              )}
            </Stack.Screen>
            <Stack.Screen name="Registration" options={{ title: "Create Account" }}>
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
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <RootNavigator />
      <StatusBar style="light" />
    </NavigationContainer>
  );
}
