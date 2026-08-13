# Setup Guide

## Prerequisites

- Node.js >= 18
- npm or yarn
- Python 3.8+

## Installation

1. Clone the repository
   ```bash
   git clone https://github.com/algsoch0/editedframe.git
   cd editedframe
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`
   - Fill in your Firebase API keys
   - Add your Discord webhook URL
   - Add your Github token

4. Start the development server
   ```bash
   npm run dev
   ```

## Running Tests

```bash
npm run test:run
```

## Building for Production

```bash
npm run build
```

## Deployment

```bash
npm run deploy
```

This deploys to GitHub Pages.

## Project Structure

- `js/` - Main application logic
- `js/tests/` - Test files
- `js/config.js` - Configuration (Firebase, Discord, etc.)
- `js/main.js` - Main application entry point
- `js/reviews.js` - Review system
- `js/reviews-localstorage.js` - Local storage handling for reviews
- `js/chatbot.js` - Chatbot functionality
- `js/VideoPortfolio` - Video portfolio component

## Security

- All secrets should be stored in environment variables
- Discord webhook URL should be kept secret
- Firebase credentials should be kept private
