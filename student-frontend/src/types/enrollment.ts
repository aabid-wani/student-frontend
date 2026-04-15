export interface Enrollment {
  id: string
  studentId: string
  courseId: string
  enrollmentDate: string
  grade: string | null
  status: 'active' | 'completed' | 'dropped'
}

export interface StudentEnrollment {
  id: string
  student: {
    name: string
    email: string
  }
  course: {
    name: string
    code: string
  }
  enrollmentDate: string
  grade: string | null
  status: 'active' | 'completed' | 'dropped'
}

