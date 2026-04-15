import { Student } from '../types/student'
import { getStudents } from '../utils/storage'

const Navbar = () => {
  const studentCount = getStudents().length

  return (
    <nav className="navbar">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>🎓 Student Management</h1>
        <div className="count-badge">
          {studentCount} Students
        </div>
      </div>
    </nav>
  )
}

export default Navbar
