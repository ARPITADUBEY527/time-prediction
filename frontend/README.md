# 🎨 Frontend Setup Guide

## Overview

The frontend is a React.js application with a modern, responsive UI for the Food Delivery Time Prediction System.

## Project Structure

```
frontend/
├── public/
│   └── index.html              # Main HTML file
├── src/
│   ├── components/
│   │   ├── PredictionForm.js   # Input form component
│   │   ├── ResultDisplay.js    # Results display component
│   │   └── LoadingSpinner.js   # Loading indicator
│   ├── services/
│   │   └── api.js              # API service with axios
│   ├── App.js                  # Main app component
│   ├── App.css                 # App styles
│   ├── index.js                # React entry point
│   ├── index.css               # Global styles
│   └── .env.example            # Environment template
├── package.json
├── Dockerfile
└── README.md
```

## Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Setup environment:**
```bash
cp .env.example .env
```

3. **Configure API URL:**
Edit `.env` and ensure:
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Development

Start the development server:
```bash
npm start
```

Opens at: `http://localhost:3000`

## Building for Production

```bash
npm run build
```

Creates optimized build in `build/` directory.

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from create-react-app (irreversible)

## Components

### PredictionForm
- Input form for addresses, prep time, and traffic level
- Real-time validation
- Error display
- Loading state handling

**Props:**
- `onSubmit`: Callback function when form is submitted
- `loading`: Boolean to disable form during prediction

### ResultDisplay
- Shows prediction results
- Displays detailed breakdown
- Time visualization with progress bars
- Emoji indicators for quick visual feedback

**Props:**
- `result`: Prediction result object

### LoadingSpinner
- Animated loading indicator
- Informative loading messages
- Responsive design

## Styling

- **CSS3** for all styling
- **Flexbox** and **Grid** for layout
- **Animations** for smooth transitions
- **Media queries** for responsiveness

## API Integration

Uses Axios for API calls with:
- Request/response interceptors
- Error handling
- Timeout configuration
- Base URL management

## Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

## Performance Tips

1. Use production build for deployment
2. Enable gzip compression on server
3. Use CDN for static assets
4. Implement lazy loading for components

## Troubleshooting

### Port 3000 already in use
```bash
# Use different port
PORT=3001 npm start
```

### API not reachable
```bash
# Check backend is running
# Verify REACT_APP_API_URL in .env
```

### Blank page
```bash
# Check browser console for errors
# Ensure index.html exists
# Clear browser cache
```
