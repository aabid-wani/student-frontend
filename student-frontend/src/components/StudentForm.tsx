import { useEffect, useState } from 'react'
import { Student } from '../types/student'
import { addStudent, updateStudent } from '../utils/storage'

interface Props {
  editingStudent: Student | null
  onCancel: () => void
  onSuccess: () => void
}

interface FormErrors {
  name?: string
  email?: string
  grade?: string
}

const StudentForm = ({ editingStudent, onCancel, onSuccess }: Props) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    grade: '',
    age: 18
  })
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        email: editingStudent.email,
        grade: editingStudent.grade,
        age: editingStudent.age
      })
      setErrors({})
    } else {
      setFormData({ name: '', email: '', grade: '', age: 18 })
      setErrors({})
    }
  }, [editingStudent])

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
    if (!formData.grade) newErrors.grade = 'Please select a grade'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      if (editingStudent) {
        updateStudent(editingStudent.id, formData)
      } else {
        addStudent(formData)
      }
      onSuccess()
    }
  }

  const getGradeColor = (grade: string): string => {
    const colors = { A: '#10b981', B: '#3b82f6', C: '#f59e0b', D: '#ef4444', F: '#6b7280' }
    return colors[grade as keyof typeof colors] || '#6b7280'
  }

  return (
    <form onSubmit={handleSubmit} className="student-form">
      <div className="form-header">
        <h2>{editingStudent ? '✏️ Edit Student' : '➕ Add New Student'}</h2>
      </div>
      
      <div className="form-group">
        <label>Name <span className="required">*</span></label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className={errors.name ? 'input-error' : ''}
          placeholder="Enter student name"
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label>Email <span className="required">*</span></label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          className={errors.email ? 'input-error' : ''}
          placeholder="student@example.com"
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Grade <span className="required">*</span></label>
          <select
            value={formData.grade}
            onChange={(e) => setFormData({...formData, grade: e.target.value})}
            className={`grade-select ${errors.grade ? 'input-error' : ''}`}
            style={{ color: getGradeColor(formData.grade) }}
          >
            <option value="">Select Grade</option>
            <option value="A" style={{ color: getGradeColor('A') }}>A</option>
            <option value="B" style={{ color: getGradeColor('B') }}>B</option>
            <option value="C" style={{ color: getGradeColor('C') }}>C</option>
            <option value="D" style={{ color: getGradeColor('D') }}>D</option>
            <option value="F" style={{ color: getGradeColor('F') }}>F</option>
          </select>
          {errors.grade && <span className="error">{errors.grade}</span>}
        </div>

        <div className="form-group">
          <label>Age</label>
          <input
            type="number"
            value={formData.age}
            onChange={(e) => setFormData({...formData, age: Number(e.target.value)})}
            min={16}
            max={100}
            className="age-input"
            placeholder="18"
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-lg">
          {editingStudent ? '✅ Update Student' : '➕ Create Student'}
        </button>
        <button type="button" className="btn btn-secondary btn-lg" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default StudentForm
