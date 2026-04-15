import { useEffect, useState } from 'react'
import { Fee } from '../../types/fee'
import { getFees, deleteFee } from '../../utils/storage'
import { getStudents } from '../../utils/storage'
import { Student } from '../../types/student'

interface Props {
  onEdit: (fee: Fee) => void
}

const statusConfig = {
  paid: { color: '#10b981', bg: 'rgba(16, 185, 129, 0.2)' },
  pending: { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.2)' },
  overdue: { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.2)' }
}

const FeeList = ({ onEdit }: Props) => {
  const [fees, setFees] = useState<Fee[]>([])
  const [students, setStudents] = useState<Record<string, Student>>({})

  useEffect(() => {
    setFees(getFees())
  }, [])

  useEffect(() => {
    const studentMap = getStudents().reduce((acc, student) => {
      acc[student.id] = student
      return acc
    }, {} as Record<string, Student>)
    setStudents(studentMap)
  }, [])

  useEffect(() => {
    const handleStorageChange = () => {
      setFees(getFees())
    }
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this fee record?')) {
      deleteFee(id)
      setFees(getFees())
    }
  }

  return (
    <>
      <div className="list-header">
        <h2>Fees ({fees.length})</h2>
      </div>
      {fees.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💰</div>
          <h3>No fees yet</h3>
          <p>Add your first fee record!</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((fee, index) => (
              <tr key={fee.id} className={index % 2 === 0 ? 'row-even' : ''}>
                <td>{students[fee.studentId]?.name || 'Unknown'}</td>
                <td className="amount">${fee.amount.toFixed(2)}</td>
                <td>{new Date(fee.date).toLocaleDateString()}</td>
                <td>{fee.description}</td>
                <td>
                  <span className="status-badge" style={{ backgroundColor: statusConfig[fee.status]?.bg, color: statusConfig[fee.status]?.color }}>
                    {fee.status.toUpperCase()}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="btn btn-primary btn-sm" onClick={() => onEdit(fee)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(fee.id)}>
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

export default FeeList
