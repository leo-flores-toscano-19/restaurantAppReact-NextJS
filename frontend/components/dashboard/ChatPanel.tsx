'use client'

import { useState } from 'react'

interface ChatMessage {
  role: 'user' | 'agent'
  message: string
  timestamp?: Date
}

interface ChatPanelProps {
  isOpen: boolean
  onClose: () => void
}

export const ChatPanel = ({ isOpen, onClose }: ChatPanelProps) => {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([])
  const [question, setQuestion] = useState('')
  const [selectedAgent, setSelectedAgent] = useState('Application Issues')
  const [isProcessing, setIsProcessing] = useState(false)

  const agents = ['Application Issues', 'Ticket Status', 'Help with configuration']

  const sendMessage = async () => {
    if (!question.trim() || isProcessing) return

    const userMessage: ChatMessage = {
      role: 'user',
      message: question,
      timestamp: new Date(),
    }

    setChatHistory((prev) => [...prev, userMessage])
    setQuestion('')
    setIsProcessing(true)

    try {
      // Simulate AI response by fetching random issue
      const response = await fetch('http://localhost:3001/api/applicationissue/getRandomIssue')
      if (!response.ok) throw new Error('Failed to get response')

      const data = await response.json()

      const agentMessage: ChatMessage = {
        role: 'agent',
        message: data.response || 'I apologize, but I could not process your request at this time.',
        timestamp: new Date(),
      }

      setChatHistory((prev) => [...prev, agentMessage])
    } catch (error) {
      const errorMessage: ChatMessage = {
        role: 'agent',
        message: 'Sorry, there was an error processing your request. Please try again.',
        timestamp: new Date(),
      }
      setChatHistory((prev) => [...prev, errorMessage])
    } finally {
      setIsProcessing(false)
    }
  }

  const clearChat = () => {
    setChatHistory([])
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  if (!isOpen) return null

  return (
    <aside className="w-80 bg-white shadow-lg fixed right-0 top-0 h-full flex flex-col">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">Chat Assistant</h3>
          <select
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
            className="mt-1 text-sm text-gray-600 border border-gray-300 rounded px-2 py-1"
          >
            {agents.map((agent) => (
              <option key={agent} value={agent}>
                {agent}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700"
          aria-label="Close chat"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatHistory.length === 0 ? (
          <div className="text-center text-gray-500 mt-8">
            <p>Start a conversation with {selectedAgent}</p>
            <p className="text-sm mt-2">Ask a question to get help</p>
          </div>
        ) : (
          chatHistory.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-lg px-4 py-2 ${
                  msg.role === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                <p className="text-sm">{msg.message}</p>
                {msg.timestamp && (
                  <p className="text-xs mt-1 opacity-70">
                    {msg.timestamp.toLocaleTimeString()}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
        {isProcessing && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg px-4 py-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your question..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isProcessing}
          />
          <button
            onClick={sendMessage}
            disabled={!question.trim() || isProcessing}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Send
          </button>
        </div>
        <button
          onClick={clearChat}
          className="mt-2 text-sm text-gray-500 hover:text-gray-700"
        >
          Clear Chat
        </button>
      </div>
    </aside>
  )
}

