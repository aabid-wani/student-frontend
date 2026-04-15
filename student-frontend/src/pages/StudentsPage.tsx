import { useState } from 'react'
import StudentForm from '../components/students/StudentForm'
import StudentList from '../components/students/StudentList'
import { Student } from '../types/student'

const StudentsPage = () => {
  const [editingStudent, setEditingStudent] = useState<Student | null>(null)
  const [showForm, setShowForm] = useState(false)

  const handleEdit = (student: Student) => {
    setEditingStudent(student)
    setShowForm(true)
  }

  const handleCancelEdit = () => {
    setEditingStudent(null)
    setShowForm(false)
  }

  const handleSuccess = () => {
    setEditingStudent(null)
    setShowForm(false)
  }

  return (
    <div className="page-section">
      <div className="page-header">
        <button 
          className="btn btn-success"
          onClick={() => setShowForm(!showForm)}
        >
          ➕ {showForm ? 'Hide Form' : 'Add Student'}
        </button>
      </div>
      
      {showForm && (
        <div className="form-container">
          <StudentForm 
            editingStudent={editingStudent}
            onCancel={handleCancelEdit}
            onSuccess={handleSuccess}
          />
        </div>
      )}
      
      <div className="table-container">
        <StudentList onEdit={handleEdit} />
      </div>
    </div>
  )
}

export default StudentsPage
