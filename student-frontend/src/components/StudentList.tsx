import { useEffect, useState } from 'react'
import { Student } from '../types/student'
import { getStudents, deleteStudent } from '../utils/storage'

interface Props {
  onEdit: (student: Student) => void
}

const gradeEmoji = {
  A: '🥇',
  B: '🥈',
  C: '🥉',
  D: '😕',
  F: '😢'
}

const StudentList = ({ onEdit }: Props) => {
  const [students, setStudents] = useState<Student[]>([])

  useEffect(() => {
    setStudents(getStudents())
  }, [])

  useEffect(() => {
    const handleStorageChange = () => {
      setStudents(getStudents())
    }
    
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this student?')) {
      deleteStudent(id)
      setStudents(getStudents())
    }
  }

  return (
    <div>
      <h2 style={{ marginBottom: '1rem' }}>Students ({students.length})</h2>
      {students.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: '5rem', opacity: 0.7 }}>📚</div>
          <h3>No students yet</h3>
          <p>Add your first student!</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Grade</th>
                <th>Age</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.id} className={index % 2 === 0 ? 'row-even' : ''}>
                  <td>
                    <div style={{ fontWeight: '600' }}>{student.name}</div>
                  </td>
                  <td>{student.email}</td>
                  <td>
                    <span style={{ fontSize: '1.2rem' }}>
                      {gradeEmoji[student.grade as keyof typeof gradeEmoji] || '📖'} {student.grade}
                    </span>
                  </td>
                  <td>{student.age}</td>
                  <td>
                    <button className="btn btn-primary btn-sm" onClick={() => onEdit(student)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(student.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default StudentList
