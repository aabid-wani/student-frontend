import { useState } from 'react'
import CourseForm from '../components/courses/CourseForm'
import CourseList from '../components/courses/CourseList'
import { Course } from '../types/course'

const CoursesPage = () => {
  const [editingCourse, setEditingCourse] = useState<Course | null>(null)
  const [showForm, setShowForm] = useState(false)

  const handleEdit = (course: Course) => {
    setEditingCourse(course)
    setShowForm(true)
  }

  const handleCancelEdit = () => {
    setEditingCourse(null)
    setShowForm(false)
  }

  const handleSuccess = () => {
    setEditingCourse(null)
    setShowForm(false)
  }

  return (
    <div className="page-section">
      <div className="page-header">
        <button 
          className="btn btn-success"
          onClick={() => setShowForm(!showForm)}
        >
          ➕ {showForm ? 'Hide Form' : 'Add Course'}
        </button>
      </div>
      
      {showForm && (
        <div className="form-container">
          <CourseForm 
            editingCourse={editingCourse}
            onCancel={handleCancelEdit}
            onSuccess={handleSuccess}
          />
        </div>
      )}
      
      <div className="table-container">
        <CourseList onEdit={handleEdit} />
      </div>
    </div>
  )
}

export default CoursesPage

