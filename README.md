# URL Shortener

A modern, client-side URL shortener application built with React and Vite. This application allows users to shorten long URLs with custom expiry times and provides analytics for tracking usage.

## Features

### 🔗 URL Shortening
- Shorten any valid URL with a randomly generated or custom short code
- Automatic protocol detection (adds https:// if missing)
- Custom expiry times (default: 30 minutes, up to 30 days)
- Input validation and error handling

### 🎨 Custom Short Codes
- Create personalized short codes using letters, numbers, hyphens, and underscores
- Automatic conflict detection for custom codes
- Fallback to random generation if no custom code provided

### 📊 Analytics Dashboard
- View all active shortened URLs
- Real-time expiry countdown for each URL
- Click tracking for each shortened URL
- URL management (delete expired or unwanted URLs)

### 🎯 Smart Redirects
- Automatic redirection to original URLs
- Expiry validation before redirect
- User-friendly error pages for expired or invalid URLs
- Click counting for analytics

## Technology Stack

- **Frontend**: React 18 with Hooks
- **Build Tool**: Vite
- **Styling**: Pure CSS with modern design
- **Storage**: LocalStorage (client-side only)
- **Port**: localhost:3000

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd url-shortener
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

### Shortening a URL

1. Navigate to the "Shorten URL" tab
2. Enter your long URL (e.g., `https://example.com/very-long-url`)
3. Optionally set a custom short code
4. Set expiry time in minutes (default: 30 minutes)
5. Click "Shorten URL"
6. Copy the generated short URL

### Viewing Analytics

1. Navigate to the "Analytics" tab
2. View all your active shortened URLs
3. Monitor expiry countdowns
4. Track click counts
5. Delete URLs as needed

### Using Short URLs

- Share the generated short URL with others
- When accessed, users will be automatically redirected to the original URL
- Expired URLs will show an error message

## Features in Detail

### URL Validation
- Supports HTTP and HTTPS protocols
- Automatically adds HTTPS if protocol is missing
- Validates URL format before processing

### Expiry System
- Flexible expiry times from 1 minute to 30 days
- Real-time countdown display
- Automatic cleanup of expired URLs

### Storage
- All data stored locally in browser's LocalStorage
- No server required - fully client-side application
- Data persists across browser sessions

### Responsive Design
- Modern, clean interface
- Mobile-friendly responsive design
- Gradient backgrounds and smooth animations
- Accessible color scheme

## Project Structure

```
src/
├── components/
│   ├── UrlShortener.jsx    # Main URL shortening form
│   ├── Analytics.jsx       # Analytics dashboard
│   └── UrlRedirect.jsx     # Redirect handling component
├── utils/
│   └── urlUtils.js         # Utility functions for URL operations
├── App.jsx                 # Main application component
├── App.css                 # Styling
└── main.jsx               # Application entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint


## Limitations

- Data is stored locally (not shared across devices)
- URLs are only accessible from the same domain
- No server-side persistence
- Limited to browser's LocalStorage capacity

## Future Enhancements

- QR code generation for short URLs
- Bulk URL shortening
- Export analytics data
- Custom domains
- Password-protected URLs
- URL preview before redirect


