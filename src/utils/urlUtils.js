// Generate a random short code
export const generateShortCode = (length = 6) => {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

// Validate URL
export const isValidUrl = (url) => {
  try {
    const urlObj = new URL(url)
    // Check if it's http or https
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:'
  } catch {
    return false
  }
}

// Save URL to localStorage
export const saveUrl = (urlData) => {
  const existingUrls = getStoredUrls()
  existingUrls.push(urlData)
  localStorage.setItem('shortenedUrls', JSON.stringify(existingUrls))
}

// Get all stored URLs
export const getStoredUrls = () => {
  const urls = localStorage.getItem('shortenedUrls')
  return urls ? JSON.parse(urls) : []
}

// Delete a URL
export const deleteUrl = (id) => {
  const urls = getStoredUrls()
  const filteredUrls = urls.filter(url => url.id !== id)
  localStorage.setItem('shortenedUrls', JSON.stringify(filteredUrls))
}

// Update click count for a URL
export const updateUrlClicks = (id) => {
  const urls = getStoredUrls()
  const updatedUrls = urls.map(url => {
    if (url.id === id) {
      return { ...url, clicks: url.clicks + 1 }
    }
    return url
  })
  localStorage.setItem('shortenedUrls', JSON.stringify(updatedUrls))
}

// Clean up expired URLs
export const cleanupExpiredUrls = () => {
  const urls = getStoredUrls()
  const now = new Date()
  const activeUrls = urls.filter(url => new Date(url.expiryDate) > now)
  localStorage.setItem('shortenedUrls', JSON.stringify(activeUrls))
}
