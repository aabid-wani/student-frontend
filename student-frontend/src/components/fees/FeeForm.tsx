import { useEffect, useState } from 'react'
import { Fee } from '../../types/fee'
import { getStudents } from '../../utils/storage'
import { Student } from '../../types/student'
import { addFee, updateFee } from '../../utils/storage'

interface Props {
  editingFee: Fee | null
  onCancel: () => void
  onSuccess: () => void
}

interface FormData {
  studentId: string
  amount: number
  description: string
  date: string
  status: Fee['status']
}

interface FormErrors {
  studentId?: string
  amount?: string
  description?: string
  date?: string
}

const FeeForm = ({ editingFee, onCancel, onSuccess }: Props) => {
  const [formData, setFormData] = useState<FormData>({
    studentId: '',
    amount: 0,
    description: '',
    date: '',
    status: 'pending'
  })
  const [students, setStudents] = useState<Student[]>([])
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    setStudents(getStudents())
  }, [])

  useEffect(() => {
    if (editingFee) {
      setFormData({
        studentId: editingFee.studentId,
        amount: editingFee.amount,
        description: editingFee.description,
        date: editingFee.date,
        status: editingFee.status
      })
    } else {
      const today = new Date().toISOString().split('T')[0]
      setFormData({ studentId: '', amount: 0, description: '', date: today, status: 'pending' })
    }
    setErrors({})
  }, [editingFee])

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    if (!formData.studentId) newErrors.studentId = 'Please select a student'
    if (formData.amount <= 0) newErrors.amount = 'Amount must be greater than 0'
    if (!formData.description.trim()) newErrors.description = 'Description is required'
    if (!formData.date) newErrors.date = 'Date is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      const feeData: Omit<Fee, 'id'> = { ...formData }
      if (editingFee) {
        updateFee(editingFee.id, feeData)
      } else {
        addFee(feeData)
      }
      onSuccess()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-header">
        <h2>{editingFee ? 'Edit Fee' : 'Add New Fee'}</h2>
      </div>

      <div className="form-group">
        <label>Student <span className="required">*</span></label>
        <select
          value={formData.studentId}
          onChange={(e) => setFormData({...formData, studentId: e.target.value})}
          className={`form-input ${errors.studentId ? 'input-error' : ''}`}
        >
          <option value="">Select Student</option>
          {students.map(student => (
            <option key={student.id} value={student.id}>
              {student.name} ({student.email})
            </option>
          ))}
        </select>
        {errors.studentId && <span className="error">{errors.studentId}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Amount ($) <span className="required">*</span></label>
          <input
            type="number"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: Number(e.target.value)})}
            min={0}
            step={0.01}
            className={`form-input ${errors.amount ? 'input-error' : ''}`}
            placeholder="1000"
          />
          {errors.amount && <span className="error">{errors.amount}</span>}
        </div>

        <div className="form-group">
          <label>Date <span className="required">*</span></label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
            className={`form-input ${errors.date ? 'input-error' : ''}`}
          />
          {errors.date && <span className="error">{errors.date}</span>}
        </div>
      </div>

      <div className="form-group">
        <label>Description <span className="required">*</span></label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          rows={3}
          className={`form-input ${errors.description ? 'input-error' : ''}`}
          placeholder="Tuition fee, registration, etc..."
          style={{ minHeight: '100px', resize: 'vertical' }}
        />
        {errors.description && <span className="error">{errors.description}</span>}
      </div>

      <div className="form-group">
        <label>Status</label>
        <select
          value={formData.status}
          onChange={(e) => setFormData({...formData, status: e.target.value as Fee['status'] })}
          className="form-input"
        >
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingFee ? '✅ Update Fee' : '➕ Create Fee'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default FeeForm
