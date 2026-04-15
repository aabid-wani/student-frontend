import { useEffect, useState } from 'react'
import { StudentEnrollment } from '../../types/enrollment'
import { getEnrollments, deleteEnrollment } from '../../utils/storage'



interface Props {
  onEdit: (enrollment: StudentEnrollment) => void
}

const EnrollmentList = ({ onEdit }: Props) => {
  const [enrollments, setEnrollments] = useState<StudentEnrollment[]>([])

  useEffect(() => {
    setEnrollments(getEnrollments())
  }, [])

  useEffect(() => {
    const handleStorageChange = () => {
      setEnrollments(getEnrollments())
    }
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this enrollment?')) {
      deleteEnrollment(id)
      setEnrollments(getEnrollments())
    }
  }

  const statusConfig = {
    active: { bg: 'rgba(34, 197, 94, 0.2)', color: '#22c55e' },
    completed: { bg: 'rgba(59, 130, 246, 0.2)', color: '#3b82f6' },
    dropped: { bg: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }
  }

  return (
    <>
      <div className="list-header">
        <h2>Enrollments ({enrollments.length})</h2>
      </div>
      {enrollments.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎓</div>
          <h3>No enrollments yet</h3>
          <p>Add your first enrollment!</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Enrolled</th>
              <th>Grade</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((enrollment, index) => (
              <tr key={enrollment.id} className={index % 2 === 0 ? 'row-even' : ''}>
                <td className="font-semibold">{enrollment.student.name}</td>
                <td>
                  <div>
                    <strong>{enrollment.course.code}</strong>
                    <div>{enrollment.course.name}</div>
                  </div>
                </td>
                <td>{new Date(enrollment.enrollmentDate).toLocaleDateString()}</td>
                <td>{enrollment.grade || 'N/A'}</td>
                <td>
                  <span className="status-badge" style={{ backgroundColor: statusConfig[enrollment.status]?.bg, color: statusConfig[enrollment.status]?.color }}>
                    {enrollment.status.toUpperCase()}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="btn btn-primary btn-sm" onClick={() => onEdit(enrollment)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(enrollment.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}

export default EnrollmentList

