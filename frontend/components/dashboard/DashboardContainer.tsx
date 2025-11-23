'use client'

import { useState } from 'react'
import { Navigation } from './Navigation'
import { RightPanel } from './RightPanel'
import { SalesView } from '../views/SalesView'
import { DeliveriesView } from '../views/DeliveriesView'
import { CriticalIssuesView } from '../views/CriticalIssuesView'
import { WeeklyEventsView } from '../views/WeeklyEventsView'
import { POSIssuesView } from '../views/POSIssuesView'
import { PerformanceMetricsView } from '../views/PerformanceMetricsView'
import { PositiveFeedbackView } from '../views/PositiveFeedbackView'
import { ResponseTimeView } from '../views/ResponseTimeView'
import { PromosPerStoreView } from '../views/PromosPerStoreView'
import { ActivePromotionsView } from '../views/ActivePromotionsView'
import { PromoCalendarView } from '../views/PromoCalendarView'
import { ChatView } from '../views/ChatView'
import { AboutThisAppView } from '../views/AboutThisAppView'

export const DashboardContainer = () => {
  const [currentView, setCurrentView] = useState('weeklyEvents')
  const [chatQuestion, setChatQuestion] = useState<string | undefined>(undefined)
  const [selectedAgent, setSelectedAgent] = useState('Application Issues')
  const [chatKey, setChatKey] = useState(0) // Key to force ChatView remount when agent changes

  const handleChatSubmit = (question: string, agent: string) => {
    setChatQuestion(question)
    setSelectedAgent(agent)
    setCurrentView('chat')
  }

  const handleAgentChange = (agent: string) => {
    setSelectedAgent(agent)
    // Force ChatView to remount and clear chat by changing key
    setChatKey((prev) => prev + 1)
    // Clear the question
    setChatQuestion(undefined)
    // If we're in chat view, stay there but with cleared chat
    if (currentView === 'chat') {
      // The key change will cause ChatView to remount and clear
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex overflow-hidden">
      <Navigation 
        currentView={currentView} 
        onViewChange={setCurrentView}
        onChatSubmit={handleChatSubmit}
        onAgentChange={handleAgentChange}
      />
      
      <main className="flex-1 bg-white p-6 overflow-y-auto flex flex-col min-h-screen ml-64 mr-64">
        {currentView === 'chat' && (
          <ChatView 
            key={chatKey} 
            selectedAgent={selectedAgent} 
            question={chatQuestion} 
          />
        )}
        {currentView === 'weeklyEvents' && <WeeklyEventsView />}
        {currentView === 'sales' && <SalesView />}
        {currentView === 'deliveries' && <DeliveriesView />}
        {currentView === 'posIssues' && <POSIssuesView />}
        {currentView === 'performanceMetrics' && <PerformanceMetricsView />}

        {currentView === 'criticalIssues' && <CriticalIssuesView />}
        {currentView === 'positiveFeedback' && <PositiveFeedbackView />}
        {currentView === 'responseTime' && <ResponseTimeView />}
        {currentView === 'promosPerStore' && <PromosPerStoreView />}
        {currentView === 'activePromotions' && <ActivePromotionsView />}
        {currentView === 'promoCalendar' && <PromoCalendarView />}
        {currentView === 'aboutThisApp' && <AboutThisAppView />}
      </main>

      <RightPanel currentView={currentView} onViewChange={setCurrentView} />
    </div>
  )
}
