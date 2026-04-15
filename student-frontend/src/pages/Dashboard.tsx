import { useEffect, useState } from 'react'
import { Student } from '../types/student'
import { getStudents } from '../utils/storage'

const Dashboard = () => {
  const [students, setStudents] = useState<Student[]>([])
  const [stats, setStats] = useState({
    total: 0,
    avgAge: 0,
    topGrade: '',
    gradeCounts: { A: 0, B: 0, C: 0, D: 0, F: 0 }
  })

  useEffect(() => {
    const data = getStudents()
    setStudents(data)
    
    if (data.length > 0) {
      const avgAge = Math.round(data.reduce((sum, s) => sum + s.age, 0) / data.length)
      const gradeCounts = data.reduce((acc, s) => {
        acc[s.grade as keyof typeof acc]!++
        return acc
      }, { A: 0, B: 0, C: 0, D: 0, F: 0 } as any)
      
      const topGrade = Object.entries(gradeCounts).reduce((a, b) => (b[1] as number > (a[1] as number) ? b : a))[0] as string

      setStats({ total: data.length, avgAge, topGrade, gradeCounts })
    }
  }, [])

  return (
    <div>
      <h1 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '2rem' }}>📊 Dashboard</h1>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-number">{stats.total}</div>
          <h3>Total Students</h3>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.avgAge} yrs</div>
          <h3>Avg Age</h3>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.topGrade}</div>
          <h3>Top Grade</h3>
        </div>
        <div className="stat-card">
          <div className="stat-number">{students.length}</div>
          <h3>Active Today</h3>
        </div>
      </div>

      <div className="glass-card" style={{ 
        background: 'var(--glass-bg)', 
        backdropFilter: 'blur(20px)', 
        border: '1px solid var(--glass-border)', 
        borderRadius: '20px', 
        padding: '2rem',
        marginTop: '2rem'
      }}>
        <h2>Recent Activity</h2>
        {students.length > 0 ? (
          <div>
            {students.slice(-3).map(student => (
              <div key={student.id} style={{ padding: '1rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <strong>{student.name}</strong> - {student.grade} grade
              </div>
            ))}
          </div>
        ) : (
          <p>No recent activity</p>
        )}
      </div>
    </div>
  )
}

export default Dashboard
