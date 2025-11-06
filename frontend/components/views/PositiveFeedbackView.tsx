'use client'

import { useState, useEffect } from 'react'

interface Feedback {
  id: number
  storeName: string
  feedbackPerson: string
  feedbackDetails: string
  module: string
  date: string
  rating: number
  helpful: boolean
}

interface PositiveFeedbackData {
  feedback: Feedback[]
}

export const PositiveFeedbackView = () => {
  const [data, setData] = useState<PositiveFeedbackData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<string>('date')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')

  useEffect(() => {
    loadFeedback()
  }, [sortBy, sortDirection])

  const loadFeedback = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(
        `http://localhost:3001/api/positiveFeedback/getPositiveFeedbackSorted?sortBy=${sortBy}&sortDirection=${sortDirection}`
      )
      if (!response.ok) throw new Error('Failed to fetch')
      const result = await response.json()
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(column)
      setSortDirection('desc')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="ml-2 text-gray-600">Loading...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        Error: {error}
      </div>
    )
  }

  if (!data) return null

  const SortIcon = ({ column }: { column: string }) => {
    if (sortBy !== column) return null
    return sortDirection === 'asc' ? ' ↑' : ' ↓'
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Positive Feedback</h2>
      
      <div className="grid grid-cols-1 gap-4">
        {data.feedback.map((feedback) => (
          <div key={feedback.id} className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{feedback.feedbackPerson}</h3>
                <p className="text-sm text-gray-600">{feedback.storeName} • {feedback.module}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < feedback.rating ? 'text-yellow-400' : 'text-gray-300'}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-gray-500">{feedback.date}</span>
              </div>
            </div>
            <p className="text-gray-700 mb-2">{feedback.feedbackDetails}</p>
            {feedback.helpful && (
              <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                ✓ Helpful
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
