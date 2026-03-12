# 🤖 AI Support Avatar (Hackathon Demo)

**A minimal Next.js customer support demo with AI avatar interface**

> A clean, frontend-only hackathon demo showcasing an AI support avatar interface with voice input capabilities.

[![Next.js](https://img.shields.io/badge/Next.js-15+-black.svg)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0+-38B2AC.svg)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## ✨ Features

### 🎯 **Core Capabilities**
- **🎤 Voice Input** - Browser-based speech recognition using Web Speech API
- **💬 Chat Interface** - Clean, intuitive conversation UI
- **🎭 Avatar Display** - Placeholder for future AI avatar video integration
- **📚 Documentation Sources** - Auto-referenced documentation based on queries
- **🔄 Mock API** - Simulated backend for easy testing and extension

### 🚀 **Demo Features**
- **🔄 Real-time voice-to-text** - Automatic message sending when user stops speaking
- **🎙️ Audio-driven avatar lip-sync** - Mouth animation reacts to actual speech volume
- **✍️ Typed responses** - AI responses appear character-by-character while avatar speaks
- **😊 Emotional expressions** - Avatar changes emotions (neutral, happy, thinking, explaining)
- **🔌 Pluggable AI providers** - Switch between Groq (free), OpenAI, Local LLM, or Mock
- **🗣️ Text-to-speech** - Browser SpeechSynthesis API with avatar lip sync
- **Dark mode** - Full dark/light theme support
- **Responsive design** - Works on desktop and tablet

## 🏗️ Architecture

```
apps/client/src/
├── components/
│   ├── Avatar3D.tsx           # 3D avatar with facial animations
│   ├── AvatarPanel.tsx        # Avatar container with emotion control
│   ├── ChatPanel.tsx          # Chat with typed responses
│   ├── VoiceInput.tsx         # Voice input w/ auto-send
│   └── ui/                    # shadcn/ui components
├── services/ai/
│   ├── aiService.ts           # Main orchestrator
│   └── providers/
│       ├── types.ts           # AIProvider interface
│       ├── groqProvider.ts     # Groq (free)
│       ├── openaiProvider.ts   # OpenAI
│       ├── localProvider.ts    # Local LLM
│       └── mockProvider.ts     # Offline
├── config/
│   └── aiConfig.ts            # Provider selection & config
├── lib/
│   ├── speech.ts              # Text-to-speech wrapper
│   └── utils.ts               # Utilities
└── app/
    ├── page.tsx               # Main page
    └── globals.css            # Tailwind styles
```

## 🔧 Technology Stack

### Frontend (TypeScript/React)
- **🖼️ Framework:** Next.js 15 with App Router
- **🎨 UI:** Tailwind CSS + shadcn/ui components
- **🎙️ Voice:** Web Speech API
- **📦 Package Manager:** PNPM

## 📋 Requirements

- **Node.js:** 20+
- **PNPM:** Latest version
- **Browser:** Chrome, Edge, or Safari (for Web Speech API)

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Install all dependencies
pnpm install
```

### 2. Run Development Server

```bash
# Start the development server
pnpm dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

### 3. Build for Production

```bash
# Build the application
pnpm build

# Start production server
pnpm start
```

## 🎮 Usage Guide

### Voice Input (Recommended, Fastest)
1. **Click microphone button** (blue circle at bottom)
2. **Speak a question** (any length, any duration)
3. **Stop speaking** → Message auto-sends immediately
4. **Watch avatar respond**:
   - 🗣️ Speaks response using Web Speech API
   - 👄 Mouth animates based on actual audio volume
   - ✍️ Response text appears character-by-character
   - 😊 Avatar shows emotion (explaining → happy)

### Manual Chat Input
- Type questions in chat box
- Click **Send** button
- Same response sequence follows

### Stop Avatar Speaking
- Click red **Stop** button while avatar is speaking
- Immediately stops speech and resets avatar to neutral

## 📋 Example Responses (Mock Provider)

The mock API recognizes these questions:

1. **"How do I configure API authentication?"**
   - Returns step-by-step authentication setup

2. **"How to setup webhooks?"**
   - Provides webhook configuration guide

3. **"Rate limits"**
   - Explains API rate limiting

4. **"Error handling"**
   - Best practices for error handling

For any other question, it returns a general help response.

## 🔌 AI Provider Setup

The system uses a pluggable provider architecture. Switch providers by editing one line in `apps/client/src/config/aiConfig.ts`:

**Free Option: Groq (Recommended)**
```bash
# .env.local
NEXT_PUBLIC_GROQ_API_KEY=gsk_your_key_here
```

**Paid Option: OpenAI**
```bash
# .env.local
NEXT_PUBLIC_OPENAI_API_KEY=sk_your_key_here
```

**Local Option: Self-Hosted LLM (Ollama, LM Studio)**
```bash
# .env.local
NEXT_PUBLIC_AI_ENDPOINT=http://localhost:11434/api/chat
```

**Offline Option: Mock (No API Needed)**
- Works out of the box with predefined responses

See `SETUP_GUIDE.md` for detailed setup instructions.

## 🎨 Customization

### Adding New Knowledge

Edit `apps/client/src/services/mockApi.ts`:

```typescript
const knowledgeBase: KnowledgeBase = {
  "your question keyword": {
    answer: "Your detailed answer...",
    sources: ["Source 1", "Source 2"]
  },
  // Add more Q&A pairs
};
```

### Styling

- Edit `apps/client/src/app/globals.css` for global styles
- Modify Tailwind classes in components for custom styling
- Update theme colors in globals.css `:root` section

### Avatar Integration

Replace the placeholder in `AvatarPanel.tsx`:

```tsx
<video
  className="w-full h-full object-cover rounded-lg shadow-xl"
  autoPlay
  loop
  src="YOUR_AVATAR_VIDEO_URL"
/>
```

## 📱 Browser Compatibility

| Feature | Chrome | Edge | Safari | Firefox |
|---------|--------|------|--------|---------|
| Chat UI | ✅ | ✅ | ✅ | ✅ |
| Voice Input | ✅ | ✅ | ✅ | ❌* |

*Firefox requires additional configuration for Web Speech API

## 🛠️ Development

### Code Formatting

```bash
# Format code
pnpm format

# Check formatting
pnpm format:check
```

## 📂 Project Structure

```
TalkMateAI/
├── apps/
│   └── client/          # Next.js frontend application
├── package.json         # Root package configuration
├── pnpm-workspace.yaml  # PNPM workspace config
└── README.md           # This file
```

## 🎯 Hackathon Tips

### Quick Customization Checklist
- [ ] Update avatar placeholder with your video/animation
- [ ] Add your specific Q&A pairs to mockApi.ts
- [ ] Customize color scheme in globals.css
- [ ] Update header title and description
- [ ] Add your branding/logo

### Future Enhancements
- Connect to real AI backend (OpenAI, Claude, etc.)
- Add user authentication
- Implement conversation history
- Add file upload capabilities
- Integrate real-time avatar generation
- Add analytics and feedback system

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Heroicons](https://heroicons.com)

---

<div align="center">

**⭐ Star this repo if you find it useful! ⭐**

Made with ❤️ for Hackathons

</div>
# ai-avatar-support-assistant
