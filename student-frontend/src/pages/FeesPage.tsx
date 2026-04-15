import { useState } from 'react'
import FeeForm from '../components/fees/FeeForm'
import FeeList from '../components/fees/FeeList'
import { Fee } from '../types/fee'

const FeesPage = () => {
  const [editingFee, setEditingFee] = useState<Fee | null>(null)
  const [showForm, setShowForm] = useState(false)

  const handleEdit = (fee: Fee) => {
    setEditingFee(fee)
    setShowForm(true)
  }

  const handleCancelEdit = () => {
    setEditingFee(null)
    setShowForm(false)
  }

  const handleSuccess = () => {
    setEditingFee(null)
    setShowForm(false)
  }

  return (
    <div className="page-section">
      <div className="page-header">
        <button 
          className="btn btn-success"
          onClick={() => setShowForm(!showForm)}
        >
          ➕ {showForm ? 'Hide Form' : 'Add Fee'}
        </button>
      </div>
      
      {showForm && (
        <div className="form-container">
          <FeeForm 
            editingFee={editingFee}
            onCancel={handleCancelEdit}
            onSuccess={handleSuccess}
          />
        </div>
      )}
      
      <div className="table-container">
        <FeeList onEdit={handleEdit} />
      </div>
    </div>
  )
}

export default FeesPage

