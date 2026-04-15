import { useEffect, useState } from 'react'
import { Course } from '../../types/course'
import { addCourse, updateCourse } from '../../utils/storage'

interface Props {
  editingCourse: Course | null
  onCancel: () => void
  onSuccess: () => void
}

interface FormErrors {
  name?: string
  code?: string
  credits?: string
}

const CourseForm = ({ editingCourse, onCancel, onSuccess }: Props) => {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    credits: 3,
    description: ''
  })
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    if (editingCourse) {
      setFormData({
        name: editingCourse.name,
        code: editingCourse.code,
        credits: editingCourse.credits,
        description: editingCourse.description || ''
      })
      setErrors({})
    } else {
      setFormData({ name: '', code: '', credits: 3, description: '' })
      setErrors({})
    }
  }, [editingCourse])

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Course name is required'
    if (!formData.code.trim()) newErrors.code = 'Course code is required'
    if (formData.credits < 1 || formData.credits > 10) newErrors.credits = 'Credits must be 1-10'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      if (editingCourse) {
        updateCourse(editingCourse.id, formData)
      } else {
        addCourse(formData)
      }
      onSuccess()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-header">
        <h2>{editingCourse ? 'Edit Course' : 'Add New Course'}</h2>
      </div>
      
      <div className="form-group">
        <label>Name <span className="required">*</span></label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className={`form-input ${errors.name ? 'input-error' : ''}`}
          placeholder="Course name"
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Code <span className="required">*</span></label>
          <input
            type="text"
            value={formData.code}
            onChange={(e) => setFormData({...formData, code: e.target.value})}
            className={`form-input ${errors.code ? 'input-error' : ''}`}
            placeholder="CS101"
          />
          {errors.code && <span className="error">{errors.code}</span>}
        </div>

        <div className="form-group">
          <label>Credits <span className="required">*</span></label>
          <input
            type="number"
            value={formData.credits}
            onChange={(e) => setFormData({...formData, credits: Number(e.target.value)})}
            min={1}
            max={10}
            className={`form-input ${errors.credits ? 'input-error' : ''}`}
            placeholder="3"
          />
          {errors.credits && <span className="error">{errors.credits}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Description (optional)</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          rows={3}
          className="form-input"
          placeholder="Course description..."
          style={{ minHeight: '100px', resize: 'vertical' }}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingCourse ? '✅ Update Course' : '➕ Create Course'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default CourseForm
