'use client'

import { useState, useEffect } from 'react'

interface Promotion {
  title: string
  description: string
  type: string
  date: string
}

type PromotionsData = Promotion[]

export const PromosPerStoreView = () => {
  const [data, setData] = useState<PromotionsData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadPromotions()
  }, [])

  const loadPromotions = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('http://localhost:3001/api/promotions/getPromotions')
      if (!response.ok) throw new Error('Failed to fetch')
      const result = await response.json()
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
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

  // Group promotions by date/month
  const groupedByDate = data.reduce((acc, promo) => {
    const dateKey = promo.date.substring(0, 7) // YYYY-MM
    if (!acc[dateKey]) {
      acc[dateKey] = []
    }
    acc[dateKey].push(promo)
    return acc
  }, {} as Record<string, Promotion[]>)

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Promos per Store</h2>
      
      <div className="space-y-6">
        {Object.entries(groupedByDate).map(([month, promos]) => (
          <div key={month} className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{month}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {promos.map((promo, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">{promo.title}</h4>
                  <p className="text-sm text-gray-600 mb-2">{promo.description}</p>
                  <p className="text-xs text-gray-500">Date: {promo.date}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
