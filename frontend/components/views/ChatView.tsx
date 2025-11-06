'use client'

import { useState, useEffect } from 'react'

interface ChatMessage {
  role: 'user' | 'agent' | 'error'
  message: string
  agent?: string
  timestamp: Date
}

interface ChatViewProps {
  selectedAgent: string
  question?: string
  onQuestionProcessed?: () => void
}

export const ChatView = ({ selectedAgent, question, onQuestionProcessed }: ChatViewProps) => {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [processedQuestion, setProcessedQuestion] = useState<string | null>(null)
  const [previousAgent, setPreviousAgent] = useState<string>(selectedAgent)

  // Clear chat when agent changes
  useEffect(() => {
    if (selectedAgent !== previousAgent) {
      setChatHistory([])
      setProcessedQuestion(null)
      setPreviousAgent(selectedAgent)
      setIsProcessing(false)
    }
  }, [selectedAgent, previousAgent])

  // Handle new question
  useEffect(() => {
    if (question && question !== processedQuestion) {
      setProcessedQuestion(question)
      handleSubmitQuestion(question)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question])

  const getEndpointForAgent = (agent: string): string => {
    switch (agent) {
      case 'Application Issues':
        return 'http://localhost:3001/api/applicationissue/getRandomIssue'
      case 'Ticket Status':
        return 'http://localhost:3001/api/ticketStatus/getTicketStatus'
      case 'Help with configuration':
        return 'http://localhost:3001/api/configuration/getConfiguration'
      default:
        return 'http://localhost:3001/api/applicationissue/getRandomIssue'
    }
  }

  const handleSubmitQuestion = async (q: string) => {
    if (!q.trim() || isProcessing) return

    const userMessage: ChatMessage = {
      role: 'user',
      message: q,
      timestamp: new Date(),
    }

    setChatHistory((prev) => [...prev, userMessage])
    setIsProcessing(true)

    try {
      const endpoint = getEndpointForAgent(selectedAgent)
      const response = await fetch(endpoint)
      if (!response.ok) throw new Error('Failed to get response')

      const data = await response.json()

      const agentMessage: ChatMessage = {
        role: 'agent',
        message: data.response || 'I apologize, but I could not process your request at this time.',
        agent: selectedAgent,
        timestamp: new Date(),
      }

      setChatHistory((prev) => [...prev, agentMessage])
    } catch (error) {
      const errorMessage: ChatMessage = {
        role: 'error',
        message: 'Sorry, there was an error processing your request.',
        timestamp: new Date(),
      }
      setChatHistory((prev) => [...prev, errorMessage])
    } finally {
      setIsProcessing(false)
      if (onQuestionProcessed) {
        onQuestionProcessed()
      }
    }
  }

  const clearChat = () => {
    setChatHistory([])
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Chat History</h2>
        <button
          onClick={clearChat}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span>Clear Chat</span>
        </button>
      </div>
      <div className="flex-1 overflow-y-auto space-y-4">
        {chatHistory.length === 0 ? (
          <div className="text-center text-gray-500 mt-8">
            <p>Start a conversation with {selectedAgent}</p>
            <p className="text-sm mt-2">Ask a question from the Virtual Agent panel</p>
          </div>
        ) : (
          chatHistory.map((chat, index) => (
            <div
              key={index}
              className={`rounded-lg p-4 border ${
                chat.role === 'user'
                  ? 'bg-blue-50 border-blue-200'
                  : chat.role === 'agent'
                  ? 'bg-green-50 border-green-200'
                  : 'bg-red-50 border-red-200'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">
                  {chat.role === 'user' ? 'You' : chat.role === 'agent' ? chat.agent || 'Agent' : 'System'}
                </span>
                <span className="text-sm text-gray-500">
                  {chat.timestamp.toLocaleTimeString()}
                </span>
              </div>
              <p className="text-gray-700">{chat.message}</p>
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
    </div>
  )
}

