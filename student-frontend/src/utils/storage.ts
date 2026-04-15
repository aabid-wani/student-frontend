import { Student } from '../types/student';
import { Course } from '../types/course';
import { Fee } from '../types/fee';

const STUDENT_STORAGE_KEY = 'students';
const COURSE_STORAGE_KEY = 'courses';
const FEE_STORAGE_KEY = 'fees';

// Students
export const getStudents = (): Student[] => {
  const stored = localStorage.getItem(STUDENT_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveStudents = (students: Student[]): void => {
  localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(students));
};

export const addStudent = (student: Omit<Student, 'id'>): Student => {
  const students = getStudents();
  const newStudent: Student = {
    id: crypto.randomUUID(),
    ...student
  };
  students.push(newStudent);
  saveStudents(students);
  return newStudent;
};

export const updateStudent = (id: string, updatedStudent: Partial<Student>): void => {
  const students = getStudents();
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...updatedStudent };
    saveStudents(students);
  }
};

export const deleteStudent = (id: string): void => {
  const students = getStudents();
  const filtered = students.filter(s => s.id !== id);
  saveStudents(filtered);
};

// Courses
export const getCourses = (): Course[] => {
  const stored = localStorage.getItem(COURSE_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveCourses = (courses: Course[]): void => {
  localStorage.setItem(COURSE_STORAGE_KEY, JSON.stringify(courses));
};

export const addCourse = (course: Omit<Course, 'id'>): Course => {
  const courses = getCourses();
  const newCourse: Course = {
    id: crypto.randomUUID(),
    ...course
  };
  courses.push(newCourse);
  saveCourses(courses);
  return newCourse;
};

export const updateCourse = (id: string, updatedCourse: Partial<Course>): void => {
  const courses = getCourses();
  const index = courses.findIndex(c => c.id === id);
  if (index !== -1) {
    courses[index] = { ...courses[index], ...updatedCourse };
    saveCourses(courses);
  }
};

export const deleteCourse = (id: string): void => {
  const courses = getCourses();
  const filtered = courses.filter(c => c.id !== id);
  saveCourses(filtered);
};

// Fees
export const getFees = (): Fee[] => {
  const stored = localStorage.getItem(FEE_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveFees = (fees: Fee[]): void => {
  localStorage.setItem(FEE_STORAGE_KEY, JSON.stringify(fees));
};

export const addFee = (fee: Omit<Fee, 'id'>): Fee => {
  const fees = getFees();
  const newFee: Fee = {
    id: crypto.randomUUID(),
    ...fee
  };
  fees.push(newFee);
  saveFees(fees);
  return newFee;
};

export const updateFee = (id: string, updatedFee: Partial<Fee>): void => {
  const fees = getFees();
  const index = fees.findIndex(f => f.id === id);
  if (index !== -1) {
    fees[index] = { ...fees[index], ...updatedFee };
    saveFees(fees);
  }
};

export const deleteFee = (id: string): void => {
  const fees = getFees();
  const filtered = fees.filter(f => f.id !== id);
  saveFees(filtered);
};




// ===== ENROLLMENTS =====
const ENROLLMENT_STORAGE_KEY = 'enrollments';

interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrollmentDate: string;
  grade: string | null;
  status: 'active' | 'completed' | 'dropped';
}

export const getRawEnrollments = (): Enrollment[] => {
  const stored = localStorage.getItem(ENROLLMENT_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveEnrollments = (enrollments: Enrollment[]): void => {
  localStorage.setItem(ENROLLMENT_STORAGE_KEY, JSON.stringify(enrollments));
};

export const getEnrollments = (): StudentEnrollment[] => {
  const enrollments: Enrollment[] = getRawEnrollments();
  const students = getStudents();
  const courses = getCourses();
  return enrollments.map(enr => ({
    id: enr.id,
    student: students.find(s => s.id === enr.studentId) || { name: 'Unknown', email: '' },
    course: courses.find(c => c.id === enr.courseId) || { name: 'Unknown', code: '' },
    enrollmentDate: enr.enrollmentDate,
    grade: enr.grade,
    status: enr.status
  })).filter(enr => enr.student.name !== 'Unknown' && enr.course.name !== 'Unknown');
};

export const addEnrollment = (enrollment: Omit<Enrollment, 'id'>): Enrollment => {
  const enrollments = getRawEnrollments();
  const newEnrollment: Enrollment = {
    id: crypto.randomUUID(),
    ...enrollment
  };
  enrollments.push(newEnrollment);
  saveEnrollments(enrollments);
  return newEnrollment;
};

export const updateEnrollment = (id: string, updatedEnrollment: Partial<Enrollment>): void => {
  const enrollments = getRawEnrollments();
  const index = enrollments.findIndex(e => e.id === id);
  if (index !== -1) {
    enrollments[index] = { ...enrollments[index], ...updatedEnrollment };
    saveEnrollments(enrollments);
  }
};

export const deleteEnrollment = (id: string): void => {
  const enrollments = getRawEnrollments();
  const filtered = enrollments.filter(e => e.id !== id);
  saveEnrollments(filtered);
};

