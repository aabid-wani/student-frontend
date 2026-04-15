import { ReactNode } from 'react'

const Sidebar = ({ activePage, onPageChange }: { activePage: string, onPageChange: (page: string) => void }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' as ReactNode },
    { id: 'students', label: 'Students', icon: '👥' as ReactNode },
    { id: 'courses', label: 'Courses', icon: '📚' as ReactNode },
    { id: 'enrollments', label: 'Enrollments', icon: '🎓' as ReactNode },
    { id: 'fees', label: 'Fees', icon: '💰' as ReactNode },
  ]

  return (
    <aside className="sidebar">
      <h3 className="sidebar-title">Menu</h3>
      
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`sidebar-item ${activePage === item.id ? 'active' : ''}`}
            onClick={() => onPageChange(item.id)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar

