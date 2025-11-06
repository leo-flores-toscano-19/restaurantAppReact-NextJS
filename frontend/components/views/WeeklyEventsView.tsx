'use client'

import { useState, useEffect } from 'react'

interface WeeklyEvent {
  id: number
  title: string
  description: string
  date: string
  time: string
  type: string
  priority: string
  color: string
}

interface WeeklyEventsData {
  events: WeeklyEvent[]
}

export const WeeklyEventsView = () => {
  const [data, setData] = useState<WeeklyEventsData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadEvents()
  }, [])

  const loadEvents = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('http://localhost:3001/api/weeklyEvents/getWeeklyEvents')
      if (!response.ok) throw new Error('Failed to fetch')
      const result = await response.json()
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'meeting': return 'bg-blue-100 text-blue-800'
      case 'task': return 'bg-purple-100 text-purple-800'
      case 'event': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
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

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Weekly Events</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.events.map((event) => (
          <div key={event.id} className="bg-white rounded-lg shadow p-6 border-l-4" style={{ borderLeftColor: event.color }}>
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
              <div className="flex gap-2">
                <span className={`px-2 py-1 rounded text-xs ${getTypeColor(event.type)}`}>
                  {event.type}
                </span>
                <span className={`px-2 py-1 rounded text-xs ${getPriorityColor(event.priority)}`}>
                  {event.priority}
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">{event.description}</p>
            <div className="flex items-center text-sm text-gray-500">
              <span className="mr-4">📅 {event.date}</span>
              <span>⏰ {event.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
