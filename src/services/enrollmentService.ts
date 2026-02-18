import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY_ENROLLMENTS = "@codekid/enrollments";
const COURSE_PRICE = 3500; // 3500 Naira per course (matching course catalog)

export interface CourseEnrollment {
  courseId: string;
  courseName: string;
  enrolledAt: string;
  paid: boolean;
  paymentMethod?: string;
  completedLessons: string[];
}

export async function getEnrollments(): Promise<CourseEnrollment[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY_ENROLLMENTS);
    if (!raw) return [];
    return JSON.parse(raw) as CourseEnrollment[];
  } catch {
    return [];
  }
}

export async function isCourseEnrolled(courseId: string): Promise<boolean> {
  console.log("Checking enrollment for course:", courseId);
  // Free courses are always available
  if (courseId === "setup-introduction") {
    console.log("Setup course - always enrolled");
    return true;
  }

  const enrollments = await getEnrollments();
  const isEnrolled = enrollments.some((e) => e.courseId === courseId && e.paid);
  console.log("Course enrollment status:", isEnrolled);
  return isEnrolled;
}

export async function enrollInFreeCourse(
  courseId: string,
  courseName: string,
): Promise<CourseEnrollment> {
  console.log("Enrolling in free course:", courseId, courseName);
  const enrollments = await getEnrollments();

  const enrollment: CourseEnrollment = {
    courseId,
    courseName,
    enrolledAt: new Date().toISOString(),
    paid: true,
    paymentMethod: "free",
    completedLessons: [],
  };

  const updatedEnrollments = enrollments.filter((e) => e.courseId !== courseId);
  updatedEnrollments.push(enrollment);

  await AsyncStorage.setItem(
    KEY_ENROLLMENTS,
    JSON.stringify(updatedEnrollments),
  );
  console.log("Free course enrollment completed");
  return enrollment;
}

export async function enrollInCourse(
  courseId: string,
  courseName: string,
  paymentMethod: string,
): Promise<CourseEnrollment> {
  const enrollments = await getEnrollments();

  const enrollment: CourseEnrollment = {
    courseId,
    courseName,
    enrolledAt: new Date().toISOString(),
    paid: true,
    paymentMethod,
    completedLessons: [],
  };

  const updatedEnrollments = enrollments.filter((e) => e.courseId !== courseId);
  updatedEnrollments.push(enrollment);

  await AsyncStorage.setItem(
    KEY_ENROLLMENTS,
    JSON.stringify(updatedEnrollments),
  );
  return enrollment;
}

export async function markLessonCompleted(
  courseId: string,
  lessonId: string,
): Promise<void> {
  const enrollments = await getEnrollments();
  const enrollment = enrollments.find((e) => e.courseId === courseId);

  if (enrollment && !enrollment.completedLessons.includes(lessonId)) {
    enrollment.completedLessons.push(lessonId);
    await AsyncStorage.setItem(KEY_ENROLLMENTS, JSON.stringify(enrollments));
  }
}

export async function getCourseProgress(courseId: string): Promise<number> {
  const enrollments = await getEnrollments();
  const enrollment = enrollments.find((e) => e.courseId === courseId);

  if (!enrollment) return 0;

  // Each course has 12 lessons
  return Math.round((enrollment.completedLessons.length / 12) * 100);
}

export { COURSE_PRICE };
