'use client'

import { useState, useEffect } from 'react'

interface CalendarDay {
  day: number
  date: string
  isToday: boolean
}

interface CalendarEvent {
  date: string
  title: string
  description: string
  type: string
}

interface CalendarData {
  year: number
  month: number
  monthName: string
  days: CalendarDay[]
  firstDayOfMonth: number
  events: CalendarEvent[]
}

export const PromoCalendarView = () => {
  const [calendarData, setCalendarData] = useState<CalendarData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)

  useEffect(() => {
    loadCalendarData()
  }, [])

  const loadCalendarData = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('http://localhost:3001/api/calendar/getCalendarData')
      if (!response.ok) throw new Error('Failed to fetch')
      const result = await response.json()
      setCalendarData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  const getEventsForDate = (date: string): CalendarEvent[] => {
    if (!calendarData) return []
    return calendarData.events.filter(event => event.date === date)
  }

  const formatDate = (date: string): string => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const getEventTypeClass = (type: string): string => {
    switch (type) {
      case 'meeting':
        return 'bg-blue-100 text-blue-800'
      case 'task':
        return 'bg-yellow-100 text-yellow-800'
      case 'promo':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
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

  if (!calendarData) return null

  // Create empty cells for days before the first day of the month
  const emptyDays = Array(calendarData.firstDayOfMonth).fill(null)

  const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Promo Calendar</h2>
        <button
          onClick={loadCalendarData}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Refresh
        </button>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="bg-white rounded-lg shadow">
          {/* Calendar Header */}
          <div className="px-6 py-4 border-b">
            <h3 className="text-xl font-semibold text-gray-800">
              {calendarData.monthName} {calendarData.year}
            </h3>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-px bg-gray-200">
            {/* Day Headers */}
            {dayHeaders.map((day) => (
              <div
                key={day}
                className="bg-gray-50 p-2 text-center text-sm font-medium text-gray-500"
              >
                {day}
              </div>
            ))}

            {/* Empty cells for days before the first day of month */}
            {emptyDays.map((_, index) => (
              <div key={`empty-${index}`} className="bg-white p-2 min-h-[100px]"></div>
            ))}

            {/* Calendar Days */}
            {calendarData.days.map((day) => {
              const events = getEventsForDate(day.date)
              return (
                <div
                  key={day.date}
                  className={`bg-white p-2 min-h-[100px] relative ${
                    day.isToday ? 'bg-blue-50' : ''
                  }`}
                >
                  <span className="text-sm font-medium">{day.day}</span>

                  {/* Events */}
                  <div className="mt-1 space-y-1">
                    {events.map((event, idx) => (
                      <div
                        key={`${event.date}-${event.title}-${idx}`}
                        className={`text-xs p-1 rounded cursor-pointer ${getEventTypeClass(event.type)}`}
                        onClick={() => setSelectedEvent(event)}
                      >
                        <span>{event.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Event Details Modal */}
        {selectedEvent && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={() => setSelectedEvent(null)}
          >
            <div
              className="bg-white rounded-lg p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold">{selectedEvent.title}</h3>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <p className="text-gray-600 mb-4">{selectedEvent.description}</p>
              <div className="text-sm text-gray-500">{formatDate(selectedEvent.date)}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
