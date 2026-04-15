import { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import StudentsPage from './pages/StudentsPage'
import CoursesPage from './pages/CoursesPage'
import FeesPage from './pages/FeesPage'
import EnrollmentsPage from './pages/EnrollmentsPage'
import './index.css'


const App = () => {
  const [activePage, setActivePage] = useState('dashboard')

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />
      case 'students':
        return <StudentsPage />
      case 'courses':
        return <CoursesPage />
      case 'fees':
        return <FeesPage />
      case 'enrollments':
        return <EnrollmentsPage />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="app-container">
      <Sidebar activePage={activePage} onPageChange={setActivePage} />
      <main className="main-content">
        <Navbar />
        <div className="page-content">
          {renderPage()}
        </div>
      </main>
    </div>
  )
}

export default App

