'use client'

import { useState } from 'react'

interface NavigationProps {
  currentView: string
  onViewChange: (view: string) => void
  onChatSubmit?: (question: string, agent: string) => void
  onAgentChange?: (agent: string) => void
}

export const Navigation = ({ currentView, onViewChange, onChatSubmit, onAgentChange }: NavigationProps) => {
  const [question, setQuestion] = useState('')
  const [selectedAgent, setSelectedAgent] = useState('Application Issues')

  const agents = ['Application Issues', 'Ticket Status', 'Help with configuration']

  const reportItems = [
    { id: 'weeklyEvents', label: 'Weekly Events', icon: '📅' },
    { id: 'sales', label: 'Sales By Store', icon: '💰' },
    { id: 'deliveries', label: 'Deliveries', icon: '📦' },
    { id: 'posIssues', label: 'POS Issues', icon: '⚠️' },
    { id: 'performanceMetrics', label: 'Performance Metrics', icon: '📊' },
  ]

  const handleSubmitQuestion = (e: React.FormEvent) => {
    e.preventDefault()
    if (!question.trim()) return

    const questionText = question
    const agent = selectedAgent
    setQuestion('')
    
    if (onChatSubmit) {
      onChatSubmit(questionText, agent)
    }
  }

  return (
    <aside className="w-64 bg-gray-100 fixed left-0 top-0 h-full flex flex-col px-4">
      <div className="flex-1 flex flex-col overflow-y-auto py-4">
        {/* Section 1: Reports */}
        <div className="bg-gradient-to-r from-sky-100 to-blue-100 rounded-lg p-4 mb-4 border border-sky-200">
          <h3 className="text-lg font-semibold mb-3 text-sky-800">Reports</h3>
          <ul className="space-y-2">
            {reportItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center space-x-2 hover:bg-sky-50 p-2 rounded transition-colors ${
                    currentView === item.id
                      ? 'bg-sky-200 text-sky-900'
                      : 'text-sky-800'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Section 2: Virtual Agent */}
        <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg p-4 border border-blue-200">
          <h3 className="text-lg font-semibold mb-3 text-blue-800">Virtual Agent</h3>
          <form onSubmit={handleSubmitQuestion}>
            <div className="mb-3">
              <label className="block text-sm font-medium mb-1 text-blue-700">
                What can I help you with?
              </label>
              <select
                value={selectedAgent}
                onChange={(e) => {
                  const newAgent = e.target.value
                  setSelectedAgent(newAgent)
                  // Clear chat when agent changes
                  if (onAgentChange) {
                    onAgentChange(newAgent)
                  }
                  // Clear the question input
                  setQuestion('')
                }}
                className="w-full bg-white/50 border border-blue-200 rounded p-2 text-blue-800 focus:ring-2 focus:ring-blue-300 focus:border-blue-300 text-sm"
              >
                {agents.map((agent) => (
                  <option key={agent} value={agent}>
                    {agent}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-3">
              <label className="block text-sm font-medium mb-1 text-blue-700">
                Please type your question
              </label>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Type your question here..."
                className="w-full bg-white/50 border border-blue-200 rounded p-2 text-blue-800 placeholder-blue-300 focus:ring-2 focus:ring-blue-300 focus:border-blue-300 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold py-2 px-4 rounded hover:from-blue-600 hover:to-indigo-600 transition-colors shadow-sm text-sm"
            >
              Start Chat
            </button>
          </form>
        </div>
      </div>
    </aside>
  )
}
