import { useEffect, useState } from 'react'
import { getStoredUrls, updateUrlClicks } from '../utils/urlUtils'

function UrlRedirect({ shortCode }) {
  const [status, setStatus] = useState('loading')
  const [message, setMessage] = useState('Redirecting...')

  useEffect(() => {
    const handleRedirect = () => {
      const urls = getStoredUrls()
      const url = urls.find(u => u.shortCode === shortCode)
      
      if (!url) {
        setStatus('error')
        setMessage('Short URL not found')
        return
      }
      
      // Check if URL has expired
      const now = new Date()
      const expiry = new Date(url.expiryDate)
      
      if (now > expiry) {
        setStatus('error')
        setMessage('This short URL has expired')
        return
      }
      
      // Update click count
      updateUrlClicks(url.id)
      
      // Redirect to the original URL
      setStatus('redirecting')
      setMessage(`Redirecting to ${url.longUrl}...`)
      
      // Small delay to show the message, then redirect
      setTimeout(() => {
        window.location.href = url.longUrl
      }, 1500)
    }
    
    handleRedirect()
  }, [shortCode])

  const goHome = () => {
    window.location.href = '/'
  }

  return (
    <div className="redirect-page">
      <div className="redirect-container">
        <h1>URL Shortener</h1>
        
        {status === 'loading' && (
          <div className="loading">
            <div className="spinner"></div>
            <p>{message}</p>
          </div>
        )}
        
        {status === 'redirecting' && (
          <div className="redirecting">
            <div className="spinner"></div>
            <p>{message}</p>
            <p className="redirect-note">If you're not redirected automatically, please check if the URL is correct.</p>
          </div>
        )}
        
        {status === 'error' && (
          <div className="error">
            <h2>Oops!</h2>
            <p>{message}</p>
            <button onClick={goHome} className="home-btn">
              Go to Home
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default UrlRedirect
