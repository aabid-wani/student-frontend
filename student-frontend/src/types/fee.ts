export interface Fee {
  id: string
  studentId: string
  amount: number
  description: string
  date: string
  status: 'paid' | 'pending' | 'overdue'
}
