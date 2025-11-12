import { useState } from 'react'
import ActivityExample from './components/ActivityExample'
import UseEffectEventExample from './components/UseEffectEventExample'
import './App.css'

function App() {
  const [activeExample, setActiveExample] = useState('activity')

  return (
    <div className="app">
      <header className="app-header">
        <h1>React 19.2 - Exemplos</h1>
        <nav className="nav-tabs">
          <button
            className={activeExample === 'activity' ? 'active' : ''}
            onClick={() => setActiveExample('activity')}
          >
            Activity Component
          </button>
          <button
            className={activeExample === 'effect-event' ? 'active' : ''}
            onClick={() => setActiveExample('effect-event')}
          >
            useEffectEvent Hook
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeExample === 'activity' && <ActivityExample />}
        {activeExample === 'effect-event' && <UseEffectEventExample />}
      </main>
    </div>
  )
}

export default App









