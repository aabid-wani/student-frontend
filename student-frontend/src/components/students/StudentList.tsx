import { useEffect, useState } from 'react'
import { Student } from '../../types/student'
import { getStudents, deleteStudent } from '../../utils/storage'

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
    <>
      <div className="list-header">
        <h2>Students ({students.length})</h2>
      </div>
      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📚</div>
          <h3>No students yet</h3>
          <p>Add your first student!</p>
        </div>
      ) : (
        <table className="table">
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
                <td className="font-semibold">{student.name}</td>
                <td>{student.email}</td>
                <td>
                  <span className="grade-badge">
                    {gradeEmoji[student.grade as keyof typeof gradeEmoji] || '📖'} {student.grade}
                  </span>
                </td>
                <td>{student.age}</td>
                <td>
                  <div className="action-buttons">
                    <button className="btn btn-primary btn-sm" onClick={() => onEdit(student)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(student.id)}>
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

export default StudentList
