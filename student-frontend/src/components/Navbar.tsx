
import { getStudents } from '../utils/storage'

const Navbar = () => {
  const studentCount = getStudents().length

  return (
    <nav className="navbar">
      <h1>🎓 Student Management</h1>
      <div className="count-badge">
        {studentCount} Students
      </div>
    </nav>
  )
}

export default Navbar
