import { useEffect, useState } from 'react'
import { Student } from '../../types/student'
import { Course } from '../../types/course'
import { getStudents, getCourses } from '../../utils/storage'
import { addEnrollment, updateEnrollment } from '../../utils/storage'
import { Enrollment } from '../../types/enrollment'

interface Props {
  editingEnrollment: Enrollment | null
  onCancel: () => void
  onSuccess: () => void
}

interface FormData {
  studentId: string
  courseId: string
  enrollmentDate: string
  grade: string
  status: 'active' | 'completed' | 'dropped'
}

interface FormErrors {
  studentId?: string
  courseId?: string
}

const EnrollmentForm = ({ editingEnrollment, onCancel, onSuccess }: Props) => {
  const [formData, setFormData] = useState<FormData>({
    studentId: '',
    courseId: '',
    enrollmentDate: '',
    grade: '',
    status: 'active'
  })
  const [students, setStudents] = useState<Student[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    setStudents(getStudents())
    setCourses(getCourses())
  }, [])

  useEffect(() => {
    if (editingEnrollment) {
      setFormData({
        studentId: editingEnrollment.studentId,
        courseId: editingEnrollment.courseId,
        enrollmentDate: editingEnrollment.enrollmentDate,
        grade: editingEnrollment.grade || '',
        status: editingEnrollment.status
      })
    } else {
      const today = new Date().toISOString().split('T')[0]
      setFormData({ studentId: '', courseId: '', enrollmentDate: today, grade: '', status: 'active' })
    }
    setErrors({})
  }, [editingEnrollment])

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    if (!formData.studentId) newErrors.studentId = 'Please select a student'
    if (!formData.courseId) newErrors.courseId = 'Please select a course'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      const enrollmentData: Omit<Enrollment, 'id'> = { ...formData }
      if (editingEnrollment) {
        updateEnrollment(editingEnrollment.id, enrollmentData)
      } else {
        addEnrollment(enrollmentData)
      }
      onSuccess()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-header">
        <h2>{editingEnrollment ? 'Edit Enrollment' : 'Add New Enrollment'}</h2>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Student <span className="required">*</span></label>
          <select
            value={formData.studentId}
            onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
            className={`form-input ${errors.studentId ? 'input-error' : ''}`}
          >
            <option value="">Select Student</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.name}
              </option>
            ))}
          </select>
          {errors.studentId && <span className="error">{errors.studentId}</span>}
        </div>

        <div className="form-group">
          <label>Course <span className="required">*</span></label>
          <select
            value={formData.courseId}
            onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
            className={`form-input ${errors.courseId ? 'input-error' : ''}`}
          >
            <option value="">Select Course</option>
            {courses.map(course => (
              <option key={course.id} value={course.id}>
                {course.code} - {course.name}
              </option>
            ))}
          </select>
          {errors.courseId && <span className="error">{errors.courseId}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Enrollment Date</label>
          <input
            type="date"
            value={formData.enrollmentDate}
            onChange={(e) => setFormData({ ...formData, enrollmentDate: e.target.value })}
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'completed' | 'dropped' })}
            className="form-input"
          >
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="dropped">Dropped</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Grade (optional)</label>
        <input
          type="text"
          value={formData.grade}
          onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
          className="form-input"
          placeholder="A, B, C, etc."
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingEnrollment ? 'Update Enrollment' : 'Create Enrollment'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default EnrollmentForm

