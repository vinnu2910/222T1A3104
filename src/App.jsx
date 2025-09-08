import { useState, useEffect } from 'react'
import './App.css'
import UrlShortener from './components/UrlShortener'
import Analytics from './components/Analytics'
import UrlRedirect from './components/UrlRedirect'

function App() {
  const [currentView, setCurrentView] = useState('shortener')
  const [shortCode, setShortCode] = useState('')

  useEffect(() => {
    // Check if we're accessing a short URL
    const path = window.location.pathname
    if (path.length > 1) {
      const code = path.substring(1)
      setShortCode(code)
      setCurrentView('redirect')
    }
  }, [])

  if (currentView === 'redirect' && shortCode) {
    return <UrlRedirect shortCode={shortCode} />
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>URL Shortener</h1>
        <nav className="nav">
          <button 
            className={currentView === 'shortener' ? 'active' : ''}
            onClick={() => setCurrentView('shortener')}
          >
            Shorten URL
          </button>
          <button 
            className={currentView === 'analytics' ? 'active' : ''}
            onClick={() => setCurrentView('analytics')}
          >
            Analytics
          </button>
        </nav>
      </header>
      
      <main className="main-content">
        {currentView === 'shortener' && <UrlShortener />}
        {currentView === 'analytics' && <Analytics />}
      </main>
    </div>
  )
}

export default App
