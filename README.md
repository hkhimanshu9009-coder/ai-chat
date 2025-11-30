# AI Chat Application

A modern, responsive AI chat application powered by Google's Gemini 2.0 Flash model.

## Features

- 🎨 **Dark/Light Mode**: Toggle between beautiful dark and light themes
- 💬 **Chat History**: Persistent conversation history using localStorage
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- 🔒 **Secure API**: API keys stored securely in environment variables
- ✨ **Modern UI**: Glassmorphism design with smooth animations
- 📝 **Markdown Support**: Properly renders code blocks and formatting

## Tech Stack

- **Frontend**: HTML, CSS (Vanilla), JavaScript
- **Backend**: Vercel Serverless Functions
- **AI Model**: Google Gemini 2.0 Flash
- **Icons**: Phosphor Icons
- **Markdown**: Marked.js

## Local Development

1. Clone the repository:
```bash
git clone https://github.com/hkhimanshu9009-coder/ai-chat.git
cd ai-chat
```

2. Create a `.env` file in the root directory:
```
GEMINI_API_KEY=your_api_key_here
```

3. Open `index.html` in your browser or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

4. Visit `http://localhost:8000` in your browser

## Deployment on Vercel

1. Push your code to GitHub

2. Visit [Vercel](https://vercel.com) and import your repository

3. Configure Environment Variables in Vercel:
   - Go to Project Settings → Environment Variables
   - Add `GEMINI_API_KEY` with your API key value

4. Deploy!

Your serverless function at `/api/chat` will handle all AI requests securely.

## Project Structure

```
ai-chat/
├── index.html          # Main HTML file
├── style.css           # All styles (dark/light mode)
├── script.js           # Frontend logic
├── api/
│   └── chat.js         # Vercel serverless function
├── .env.example        # Environment variable template
├── .gitignore          # Git ignore file
├── vercel.json         # Vercel configuration
└── README.md           # This file
```

## Features Breakdown

### Theme Toggle
Click the moon/sun icon in the sidebar to switch between dark and light modes.

### Chat History
- Automatically saves all conversations
- Click any history item to load that conversation
- Hover over items to see the delete button

### Sidebar Toggle
- Desktop: Click the toggle button in the top-left
- Mobile: Click the menu button

### Markdown Support
AI responses support full Markdown formatting including:
- Code blocks with syntax highlighting
- Lists, tables, and quotes
- Bold, italic, and other formatting

## Environment Variables

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Your Google Gemini API key |

## License

MIT License - feel free to use this project for learning and development!

## Author

Created with ❤️ by [hkhimanshu9009-coder](https://github.com/hkhimanshu9009-coder)
