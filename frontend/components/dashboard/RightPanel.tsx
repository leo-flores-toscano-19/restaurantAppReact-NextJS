'use client'

interface RightPanelProps {
  currentView: string
  onViewChange: (view: string) => void
}

export const RightPanel = ({ currentView, onViewChange }: RightPanelProps) => {
  const codeRedGreenItems = [
    { id: 'criticalIssues', label: 'Critical Issues', icon: '🔴' },
    { id: 'positiveFeedback', label: 'Positive Feedback', icon: '🟢' },
    { id: 'responseTime', label: 'Response Time', icon: '⏱️' },
  ]

  const promosItems = [
    { id: 'promosPerStore', label: 'Promos per Store', icon: '🎯' },
    { id: 'activePromotions', label: 'Active Promotions', icon: '🎉' },
    { id: 'promoCalendar', label: 'Promo Calendar', icon: '📅' },
  ]

  return (
    <aside className="w-64 bg-gray-100 fixed right-0 top-0 h-full flex flex-col px-4">
      <div className="flex-1 flex flex-col overflow-y-auto py-4">
        {/* Section 3: Code Red/Green */}
        <div className="bg-gradient-to-r from-red-100 to-green-100 rounded-lg p-4 mb-4 border border-red-200">
          <h3 className="text-lg font-semibold mb-3 text-red-800">Code Red/Green</h3>
          <ul className="space-y-2">
            {codeRedGreenItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center space-x-2 hover:bg-red-50 p-2 rounded transition-colors ${
                    currentView === item.id
                      ? 'bg-red-200 text-red-900'
                      : 'text-red-800'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Section 4: Promos per Store */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4 mb-4 border border-purple-200">
          <h3 className="text-lg font-semibold mb-3 text-purple-800">Promos per Store</h3>
          <ul className="space-y-2">
            {promosItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center space-x-2 hover:bg-purple-50 p-2 rounded transition-colors ${
                    currentView === item.id
                      ? 'bg-purple-200 text-purple-900'
                      : 'text-purple-800'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Section 5: About This App */}
        <div className="bg-gradient-to-r from-indigo-100 to-blue-100 rounded-lg p-4 border border-indigo-200">
          <h3 className="text-lg font-semibold mb-3 text-indigo-800">About</h3>
          <ul className="space-y-2">
            <li>
              <button
                onClick={() => onViewChange('aboutThisApp')}
                className={`w-full flex items-center space-x-2 hover:bg-indigo-50 p-2 rounded transition-colors ${
                  currentView === 'aboutThisApp'
                    ? 'bg-indigo-200 text-indigo-900'
                    : 'text-indigo-800'
                }`}
              >
                <span>ℹ️</span>
                <span>About This App</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  )
}
