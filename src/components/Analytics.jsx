import { useState, useEffect } from 'react'
import { getStoredUrls, deleteUrl } from '../utils/urlUtils'

function Analytics() {
  const [urls, setUrls] = useState([])
  const [timeLeft, setTimeLeft] = useState({})

  useEffect(() => {
    loadUrls()
  }, [])

  useEffect(() => {
    if (urls.length > 0) {
      // Initial countdown calculation
      updateCountdowns()
      
      // Update countdown every second
      const interval = setInterval(() => {
        updateCountdowns()
      }, 1000)

      return () => clearInterval(interval)
    }
  }, [urls])

  const loadUrls = () => {
    const storedUrls = getStoredUrls()
    const activeUrls = storedUrls.filter(url => new Date(url.expiryDate) > new Date())
    setUrls(activeUrls)
    
    // Calculate initial countdown immediately
    if (activeUrls.length > 0) {
      const now = new Date()
      const initialTimeLeft = {}
      
      activeUrls.forEach(url => {
        const expiry = new Date(url.expiryDate)
        const diff = expiry - now
        
        if (diff > 0) {
          const hours = Math.floor(diff / (1000 * 60 * 60))
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
          const seconds = Math.floor((diff % (1000 * 60)) / 1000)
          
          initialTimeLeft[url.id] = `${hours}h ${minutes}m ${seconds}s`
        } else {
          initialTimeLeft[url.id] = 'Expired'
        }
      })
      
      setTimeLeft(initialTimeLeft)
    }
  }

  const updateCountdowns = () => {
    const now = new Date()
    const newTimeLeft = {}
    
    urls.forEach(url => {
      const expiry = new Date(url.expiryDate)
      const diff = expiry - now
      
      if (diff > 0) {
        const hours = Math.floor(diff / (1000 * 60 * 60))
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((diff % (1000 * 60)) / 1000)
        
        newTimeLeft[url.id] = `${hours}h ${minutes}m ${seconds}s`
      } else {
        newTimeLeft[url.id] = 'Expired'
      }
    })
    
    setTimeLeft(newTimeLeft)
  }

  const handleDelete = (id) => {
    deleteUrl(id)
    loadUrls()
  }

  const copyToClipboard = (shortCode) => {
    const shortUrl = `${window.location.origin}/${shortCode}`
    navigator.clipboard.writeText(shortUrl)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  return (
    <div className="analytics">
      <h2>URL Analytics</h2>
      
      {urls.length === 0 ? (
        <div className="no-urls">
          <p>No active shortened URLs found.</p>
          <p>Go to the "Shorten URL" tab to create your first short link!</p>
        </div>
      ) : (
        <div className="urls-table">
          {urls.map(url => (
            <div key={url.id} className="url-card">
              <div className="url-info">
                <div className="url-row">
                  <span className="label">Original URL:</span>
                  <a 
                    href={url.longUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="long-url"
                  >
                    {url.longUrl}
                  </a>
                </div>
                
                <div className="url-row">
                  <span className="label">Short URL:</span>
                  <div className="short-url-info">
                    <span className="short-url">
                      {window.location.origin}/{url.shortCode}
                    </span>
                    <button 
                      onClick={() => copyToClipboard(url.shortCode)}
                      className="copy-btn-small"
                      title="Copy to clipboard"
                    >
                      📋
                    </button>
                  </div>
                </div>
                
                <div className="url-row">
                  <span className="label">Created:</span>
                  <span>{formatDate(url.createdAt)}</span>
                </div>
                
                <div className="url-row">
                  <span className="label">Expires in:</span>
                  <span className={
                    timeLeft[url.id] === 'Expired' ? 'expired' : 
                    timeLeft[url.id] ? 'active' : 'loading-time'
                  }>
                    {timeLeft[url.id] || 'Loading...'}
                  </span>
                </div>
                
                <div className="url-row">
                  <span className="label">Clicks:</span>
                  <span className="clicks">{url.clicks}</span>
                </div>
              </div>
              
              <div className="url-actions">
                <button 
                  onClick={() => handleDelete(url.id)}
                  className="delete-btn"
                  title="Delete URL"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="analytics-summary">
        <h3>Summary</h3>
        <p>Total Active URLs: {urls.length}</p>
        <p>Total Clicks: {urls.reduce((sum, url) => sum + url.clicks, 0)}</p>
      </div>
    </div>
  )
}

export default Analytics
