'use client'

import { useState, useEffect } from 'react'

interface POSIssue {
  orderId: string
  posId: string
  monkeyTax: number
  posTax: number
  monkeyTotal: number
  posTotal: number
  postedOn: string
  logDetail: string
  date: string
  time: string
}

interface POSIssuesData {
  issues: POSIssue[]
}

export const POSIssuesView = () => {
  const [data, setData] = useState<POSIssuesData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<string>('orderId')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')

  useEffect(() => {
    loadPosIssues()
  }, [sortBy, sortDirection])

  const loadPosIssues = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(
        `http://localhost:3001/api/posIssues/getPosIssuesSorted?sortBy=${sortBy}&sortDirection=${sortDirection}`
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
      <h2 className="text-2xl font-bold text-gray-800 mb-6">POS Issues</h2>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:bg-gray-100" onClick={() => handleSort('orderId')}>
                Order ID<SortIcon column="orderId" />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:bg-gray-100" onClick={() => handleSort('posId')}>
                POS ID<SortIcon column="posId" />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:bg-gray-100" onClick={() => handleSort('monkeyTax')}>
                Monkey Tax<SortIcon column="monkeyTax" />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:bg-gray-100" onClick={() => handleSort('posTax')}>
                POS Tax<SortIcon column="posTax" />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:bg-gray-100" onClick={() => handleSort('monkeyTotal')}>
                Monkey Total<SortIcon column="monkeyTotal" />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase cursor-pointer hover:bg-gray-100" onClick={() => handleSort('posTotal')}>
                POS Total<SortIcon column="posTotal" />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Date/Time
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.issues.map((issue, idx) => {
              const isMismatch = issue.monkeyTax !== issue.posTax || issue.monkeyTotal !== issue.posTotal
              return (
                <tr key={idx} className={isMismatch ? 'hover:bg-red-50 bg-red-50' : 'hover:bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{issue.orderId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{issue.posId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${issue.monkeyTax.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${issue.posTax.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${issue.monkeyTotal.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${issue.posTotal.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded text-xs ${isMismatch ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                      {isMismatch ? 'Mismatch' : 'Match'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{issue.date} {issue.time}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
