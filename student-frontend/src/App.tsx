import { useState } from 'react'
import Navbar from './components/Navbar'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'
import Dashboard from './pages/Dashboard'
import { Student } from './types/student'
import './index.css'

function App() {
  const [editingStudent, setEditingStudent] = useState<Student | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'list'>('dashboard')

  const handleEdit = (student: Student) => {
    setEditingStudent(student)
    setShowForm(true)
    setActiveTab('list')
  }

  const handleCancelEdit = () => {
    setEditingStudent(null)
    setShowForm(false)
  }

  return (
    <div className="container">
      <Navbar />
      
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        marginBottom: '2rem',
        background: 'var(--glass-bg)',
        padding: '0.5rem',
        borderRadius: '12px',
        border: '1px solid var(--glass-border)',
        backdropFilter: 'blur(10px)'
      }}>
        <button 
          className={`btn ${activeTab === 'dashboard' ? 'btn-primary' : ''}`}
          onClick={() => setActiveTab('dashboard')}
          style={{ margin: 0 }}
        >
          Dashboard
        </button>
        <button 
          className={`btn ${activeTab === 'list' ? 'btn-primary' : ''}`}
          onClick={() => setActiveTab('list')}
          style={{ margin: 0 }}
        >
          Students
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-start', gap: '1rem', marginBottom: '2rem', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button 
            className="btn btn-success"
            onClick={() => {
              setShowForm(!showForm)
              setActiveTab('list')
            }}
          >
            {showForm ? 'Hide Form' : '➕ Add Student'}
          </button>
        </div>
        {showForm && (
          <StudentForm 
            editingStudent={editingStudent} 
            onCancel={handleCancelEdit}
            onSuccess={() => {
              setEditingStudent(null)
              setShowForm(false)
            }}
          />
        )}
      </div>

      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'list' && <StudentList onEdit={handleEdit} />}
    </div>
  )
}

export default App
