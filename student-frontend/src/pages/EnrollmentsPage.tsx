import { useState } from 'react'
import EnrollmentForm from '../components/enrollments/EnrollmentForm'
import EnrollmentList from '../components/enrollments/EnrollmentList'
import { Enrollment } from '../types/enrollment'

const EnrollmentsPage = () => {
  const [editingEnrollment, setEditingEnrollment] = useState<Enrollment | null>(null)
  const [showForm, setShowForm] = useState(false)

  const handleEdit = (enrollment: Enrollment) => {
    setEditingEnrollment(enrollment)
    setShowForm(true)
  }

  const handleCancelEdit = () => {
    setEditingEnrollment(null)
    setShowForm(false)
  }

  const handleSuccess = () => {
    setEditingEnrollment(null)
    setShowForm(false)
  }

  return (
    <div className="page-section">
      <div className="page-header">
        <button 
          className="btn btn-success"
          onClick={() => setShowForm(!showForm)}
        >
          ➕ {showForm ? 'Hide Form' : 'Add Enrollment'}
        </button>
      </div>
      
      {showForm && (
        <div className="form-container">
          <EnrollmentForm 
            editingEnrollment={editingEnrollment}
            onCancel={handleCancelEdit}
            onSuccess={handleSuccess}
          />
        </div>
      )}
      
      <div className="table-container">
        <EnrollmentList onEdit={handleEdit} />
      </div>
    </div>
  )
}

export default EnrollmentsPage

