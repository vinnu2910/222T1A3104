import { useState } from 'react'
import { generateShortCode, saveUrl, isValidUrl } from '../utils/urlUtils'

function UrlShortener() {
  const [longUrl, setLongUrl] = useState('')
  const [customCode, setCustomCode] = useState('')
  const [expiryMinutes, setExpiryMinutes] = useState(30)
  const [shortUrl, setShortUrl] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setShortUrl('') // Clear previous short URL

    // Validate URL - be more flexible with validation
    if (!longUrl.trim()) {
      setError('Please enter a URL')
      return
    }

    // Add protocol if missing
    let validUrl = longUrl.trim()
    if (!validUrl.startsWith('http://') && !validUrl.startsWith('https://')) {
      validUrl = 'https://' + validUrl
    }

    if (!isValidUrl(validUrl)) {
      setError('Please enter a valid URL (e.g., https://example.com or example.com)')
      return
    }

    // Generate or use custom short code
    let finalShortCode = customCode.trim()
    if (!finalShortCode) {
      finalShortCode = generateShortCode()
    }

    // Validate custom code format
    if (customCode.trim() && !/^[a-zA-Z0-9-_]+$/.test(customCode.trim())) {
      setError('Custom short code can only contain letters, numbers, hyphens, and underscores')
      return
    }

    // Check if custom code already exists
    if (customCode.trim()) {
      const existingUrls = JSON.parse(localStorage.getItem('shortenedUrls') || '[]')
      if (existingUrls.some(url => url.shortCode === finalShortCode)) {
        setError('Custom short code already exists. Please choose a different one.')
        return
      }
    }

    // Validate expiry time
    if (!expiryMinutes || expiryMinutes < 1) {
      setError('Expiry time must be at least 1 minute')
      return
    }

    // Save URL with expiry
    const expiryDate = new Date()
    expiryDate.setMinutes(expiryDate.getMinutes() + expiryMinutes)

    const urlData = {
      id: Date.now().toString(),
      longUrl: validUrl,
      shortCode: finalShortCode,
      expiryDate: expiryDate.toISOString(),
      createdAt: new Date().toISOString(),
      clicks: 0
    }

    try {
      saveUrl(urlData)
      const fullShortUrl = `${window.location.origin}/${finalShortCode}`
      setShortUrl(fullShortUrl)
      setSuccess('URL shortened successfully!')
      
      // Reset form
      setLongUrl('')
      setCustomCode('')
      setExpiryMinutes(30)
    } catch (error) {
      setError('Failed to save URL. Please try again.')
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl)
    setSuccess('Short URL copied to clipboard!')
  }

  return (
    <div className="url-shortener">
      <h2>Shorten Your URL</h2>
      
      <form onSubmit={handleSubmit} className="shortener-form">
        <div className="form-group">
          <label htmlFor="longUrl">Long URL *</label>
          <input
            type="url"
            id="longUrl"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
            placeholder="https://example.com/very-long-url"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="customCode">Custom Short Code (optional)</label>
          <input
            type="text"
            id="customCode"
            value={customCode}
            onChange={(e) => setCustomCode(e.target.value)}
            placeholder="my-custom-code"
            pattern="[a-zA-Z0-9-_]+"
            title="Only letters, numbers, hyphens, and underscores allowed"
          />
        </div>

        <div className="form-group">
          <label htmlFor="expiryMinutes">Expiry Time (minutes)</label>
          <input
            type="number"
            id="expiryMinutes"
            value={expiryMinutes}
            onChange={(e) => setExpiryMinutes(parseInt(e.target.value))}
            min="1"
            max="43200"
            placeholder="30"
          />
        </div>

        <button type="submit" className="submit-btn">
          Shorten URL
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
      
      {shortUrl && (
        <div className="result">
          <h3>✨ Your Shortened URL is Ready!</h3>
          <div className="short-url-container">
            <input 
              type="text" 
              value={shortUrl} 
              readOnly 
              className="short-url-input"
              onClick={(e) => e.target.select()}
            />
            <button onClick={copyToClipboard} className="copy-btn">
              📋 Copy
            </button>
          </div>
          <p className="result-info">
            Click the URL above to select all, or use the copy button. 
            Your URL will expire in {expiryMinutes} minute{expiryMinutes !== 1 ? 's' : ''}.
          </p>
        </div>
      )}
    </div>
  )
}

export default UrlShortener
