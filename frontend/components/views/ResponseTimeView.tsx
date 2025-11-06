'use client'

import { useState, useEffect } from 'react'

interface ResponseTime {
  id: number
  issueId: number
  storeName: string
  module: string
  complaint: string
  initialContactTime: string
  responseTime: string
  remediationDetails: string
  remediationDate: string
  followupDate: string
  followupDetails: string
  status: string
  assignedTo: string
  priority: string
}

interface ResponseTimesData {
  responses: ResponseTime[]
}

export const ResponseTimeView = () => {
  const [data, setData] = useState<ResponseTimesData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadResponseTimes()
  }, [])

  const loadResponseTimes = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('http://localhost:3001/api/responseTime/getResponseTimes')
      if (!response.ok) throw new Error('Failed to fetch')
      const result = await response.json()
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  const getResponseTimeColor = (time: string): string => {
    const minutes = parseInt(time.replace(' minutes', ''))
    if (minutes <= 15) return 'text-green-600 font-semibold'
    if (minutes <= 30) return 'text-yellow-600 font-semibold'
    return 'text-red-600 font-semibold'
  }

  const getStatusColor = (status: string): string => {
    switch (status.toLowerCase()) {
      case 'resolved':
        return 'bg-green-100 text-green-800'
      case 'in progress':
        return 'bg-yellow-100 text-yellow-800'
      case 'pending':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string): string => {
    switch (priority.toLowerCase()) {
      case 'critical':
        return 'bg-red-100 text-red-800'
      case 'high':
        return 'bg-orange-100 text-orange-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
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

  if (!data) return null

  return (
    <div className="p-6 bg-white">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Response Time Report</h2>
        <p className="text-gray-600">Track and analyze response times for critical issues</p>
      </div>

      <div className="space-y-4">
        {data.responses.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 p-4 border-2 border-gray-300"
          >
            {/* Header Row */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-6">
                <div>
                  <span className="text-sm font-semibold text-gray-500">Store: </span>
                  <span className="text-base text-gray-700">{item.storeName}</span>
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-500">Module: </span>
                  <span className="text-base text-gray-700">{item.module}</span>
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-500">Initial Contact: </span>
                  <span className="text-base text-gray-700">{item.initialContactTime}</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div>
                  <span className="text-sm font-semibold text-gray-500">Status: </span>
                  <span className={`text-base px-2 py-1 rounded ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-500">Priority: </span>
                  <span className={`text-base px-2 py-1 rounded ${getPriorityColor(item.priority)}`}>
                    {item.priority}
                  </span>
                </div>
              </div>
            </div>

            {/* Details Section */}
            <div className="border-t-2 border-gray-300 pt-3 mb-3">
              <div className="grid grid-cols-3 gap-3">
                <div className="border-2 border-gray-200 p-3 rounded-lg">
                  <span className="text-sm font-semibold text-gray-500 block mb-2">Complaint</span>
                  <p className="text-base text-gray-700">{item.complaint}</p>
                </div>
                <div className="border-2 border-gray-200 p-3 rounded-lg">
                  <span className="text-sm font-semibold text-gray-500 block mb-2">Remediation</span>
                  <p className="text-base text-gray-700">{item.remediationDetails}</p>
                </div>
                <div className="border-2 border-gray-200 p-3 rounded-lg">
                  <span className="text-sm font-semibold text-gray-500 block mb-2">Follow-up</span>
                  <p className="text-base text-gray-700">{item.followupDetails}</p>
                </div>
              </div>
            </div>

            {/* Response Time Row */}
            <div className="grid grid-cols-3 gap-3">
              <div className="border-2 border-gray-200 p-3 rounded-lg">
                <span className="text-sm font-semibold text-gray-500 block mb-1">Response Time</span>
                <span className={getResponseTimeColor(item.responseTime)}>
                  {item.responseTime}
                </span>
              </div>
              <div className="border-2 border-gray-200 p-3 rounded-lg">
                <span className="text-sm font-semibold text-gray-500 block mb-1">Remediation</span>
                <span className="text-base text-gray-700">{item.remediationDate}</span>
              </div>
              <div className="border-2 border-gray-200 p-3 rounded-lg">
                <span className="text-sm font-semibold text-gray-500 block mb-1">Follow-up</span>
                <span className="text-base text-gray-700">{item.followupDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
