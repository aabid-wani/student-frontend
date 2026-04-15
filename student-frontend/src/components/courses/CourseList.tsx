import { useEffect, useState } from 'react'
import { Course } from '../../types/course'
import { getCourses, deleteCourse } from '../../utils/storage'

interface Props {
  onEdit: (course: Course) => void
}

const CourseList = ({ onEdit }: Props) => {
  const [courses, setCourses] = useState<Course[]>([])

  useEffect(() => {
    setCourses(getCourses())
  }, [])

  useEffect(() => {
    const handleStorageChange = () => {
      setCourses(getCourses())
    }
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this course?')) {
      deleteCourse(id)
      setCourses(getCourses())
    }
  }

  return (
    <>
      <div className="list-header">
        <h2>Courses ({courses.length})</h2>
      </div>
      {courses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📚</div>
          <h3>No courses yet</h3>
          <p>Add your first course!</p>
        </div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Code</th>
              <th>Credits</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course, index) => (
              <tr key={course.id} className={index % 2 === 0 ? 'row-even' : ''}>
                <td className="font-semibold">{course.name}</td>
                <td><code className="code-badge">{course.code}</code></td>
                <td>{course.credits}</td>
                <td>{course.description || 'N/A'}</td>
                <td>
                  <div className="action-buttons">
                    <button className="btn btn-primary btn-sm" onClick={() => onEdit(course)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(course.id)}>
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

export default CourseList
