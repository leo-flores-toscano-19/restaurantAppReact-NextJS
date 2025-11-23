'use client'

export const AboutThisAppView = () => {
  const techStack = {
    frontend: [
      { name: 'React', version: '18.3.1', description: 'UI library for building user interfaces' },
      { name: 'Next.js', version: '14.2.5', description: 'React framework for production with server-side rendering' },
      { name: 'TypeScript', version: '5.5.4', description: 'Typed superset of JavaScript' },
      { name: 'Tailwind CSS', version: '3.4.7', description: 'Utility-first CSS framework' },
      { name: 'clsx', version: '2.1.1', description: 'Utility for constructing className strings conditionally' },
    ],
    backend: [
      { name: 'Node.js', version: '18+', description: 'JavaScript runtime environment' },
      { name: 'Express.js', version: '4.19.2', description: 'Web application framework for Node.js' },
      { name: 'TypeScript', version: '5.5.4', description: 'Typed superset of JavaScript' },
      { name: 'tsx', version: '4.16.2', description: 'TypeScript execution engine' },
      { name: 'CORS', version: '2.8.5', description: 'Cross-Origin Resource Sharing middleware' },
    ],
    testing: [
      { name: 'Jest', version: '29.7.0', description: 'JavaScript testing framework' },
      { name: 'React Testing Library', version: '14.1.2', description: 'Simple and complete testing utilities for React' },
      { name: 'Supertest', version: '7.0.0', description: 'HTTP assertion library for API testing' },
      { name: 'ts-jest', version: '29.1.5', description: 'TypeScript preprocessor for Jest' },
    ],
    architecture: [
      { name: 'Service-Oriented Architecture (SOA)', description: 'Business logic separated into service layer' },
      { name: 'DAO Pattern', description: 'Data Access Object pattern for easy data source switching' },
      { name: 'Dependency Injection', description: 'Services depend on interfaces, not concrete implementations' },
      { name: 'RESTful API', description: 'RESTful endpoints for data access' },
    ],
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">About This App</h2>
        <p className="text-gray-600 mb-8">
          Restaurant Manager Dashboard - A modern web application for managing restaurant operations
        </p>

        {/* Frontend Technologies */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-2xl font-semibold text-blue-800 mb-4 flex items-center">
            <span className="mr-2">⚛️</span>
            Frontend Technologies
          </h3>
          <div className="space-y-4">
            {techStack.frontend.map((tech, idx) => (
              <div key={idx} className="border-l-4 border-blue-500 pl-4 py-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-gray-900">{tech.name}</span>
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    v{tech.version}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Backend Technologies */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-2xl font-semibold text-green-800 mb-4 flex items-center">
            <span className="mr-2">🖥️</span>
            Backend Technologies
          </h3>
          <div className="space-y-4">
            {techStack.backend.map((tech, idx) => (
              <div key={idx} className="border-l-4 border-green-500 pl-4 py-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-gray-900">{tech.name}</span>
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    v{tech.version}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testing Technologies */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-2xl font-semibold text-purple-800 mb-4 flex items-center">
            <span className="mr-2">🧪</span>
            Testing Technologies
          </h3>
          <div className="space-y-4">
            {techStack.testing.map((tech, idx) => (
              <div key={idx} className="border-l-4 border-purple-500 pl-4 py-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-gray-900">{tech.name}</span>
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    v{tech.version}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture Patterns */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-2xl font-semibold text-orange-800 mb-4 flex items-center">
            <span className="mr-2">🏗️</span>
            Architecture & Patterns
          </h3>
          <div className="space-y-4">
            {techStack.architecture.map((pattern, idx) => (
              <div key={idx} className="border-l-4 border-orange-500 pl-4 py-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-gray-900">{pattern.name}</span>
                </div>
                <p className="text-sm text-gray-600">{pattern.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Key Features</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>Interface-based DAO pattern for easy data source switching (JSON → MongoDB)</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>Service layer for business logic separation</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>Full TypeScript support throughout the application</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>Comprehensive unit and integration testing</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>Modern UI with Tailwind CSS</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>RESTful API architecture</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

