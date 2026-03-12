# 🚀 Hackathon Quick Start Guide

## What Changed

This project has been refactored from a complex full-stack AI avatar application to a **minimal frontend-only demo** perfect for hackathons, **NOW WITH 3D AVATAR!**

### Removed ❌
- ✅ Entire `server` folder and Python backend
- ✅ WebSocket connections and FastAPI
- ✅ AI models (Whisper, SmolVLM, Kokoro TTS)
- ✅ Complex backend dependencies
- ✅ Voice activity detection backend

### Added ✅
- ✅ Mock API service (`services/mockApi.ts`)
- ✅ **3D Talking Avatar** - Real 3D avatar with lip-sync animations!
- ✅ **Avatar Toggle** - Switch between 3D and 2D simple avatar
- ✅ Clean component structure:
  - `AvatarPanel.tsx` - 3D/2D avatar with toggle
  - `TalkingHead3D.tsx` - Standalone 3D avatar component
  - `ChatPanel.tsx` - Chat interface
  - `VoiceInput.tsx` - Browser speech recognition
  - `SourcesPanel.tsx` - Documentation references
- ✅ Pre-configured Q&A knowledge base
- ✅ Simplified package.json
- ✅ Updated README with hackathon focus

## 🎯 Quick Start

```bash
# Install dependencies
pnpm install

# Run the app
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 🎤 How It Works

1. **User asks a question** (via typing or voice)
2. **Mock API matches keywords** in `services/mockApi.ts`
3. **Returns predefined answer** and documentation sources
4. **Display in chat** with sources panel below
5. **3D Avatar animates** when AI is responding

## 🎭 3D Avatar Features

The demo includes a **real 3D talking avatar** powered by the TalkingHead library:

- **Realistic 3D Model** - Full 3D character with facial animations
- **Lip-Sync Animation** - Mouth movements when AI responds
- **Ready Player Me Integration** - Uses professional avatar models
- **Toggle Mode** - Switch between 3D and simple 2D avatar
- **No Backend Required** - Runs entirely in the browser!

**Default Mode:** The app starts with the **2D animated avatar** for instant loading. Click **"Switch to 3D"** in the top-right corner to load the realistic 3D avatar (takes 10-15 seconds).

The 3D avatar loads from CDN and animates in response to chat activity. If it fails to load, you can continue using the 2D version which works great for demos!

## 🔧 Customization Points

### 1. Add New Q&A Pairs

Edit `apps/client/src/services/mockApi.ts`:

```typescript
const knowledgeBase: KnowledgeBase = {
  "your keyword": {
    answer: "Your answer here",
    sources: ["Doc 1", "Doc 2"]
  }
};
```

### 2. Replace Mock API with Real Backend

```typescript
const API_URL = "https://your-backend.com";

export async function askSupportAI(question: string) {
  const response = await fetch(`${API_URL}/ask`, {
    method: 'POST',
    body: JSON.stringify({ question }),
  });
  return await response.json();
}
```

### 3. Add Avatar Video

Replace placeholder in `components/AvatarPanel.tsx`:

```tsx
<video autoPlay loop src="/avatar.mp4" />
```

### 4. Customize Styling

- Colors: `apps/client/src/app/globals.css`
- Layout: `apps/client/src/app/page.tsx`
- Components: Individual component files

### 5. Customize 3D Avatar

Replace the avatar model in `components/TalkingHead3D.tsx`:

```typescript
await head.showAvatar({
  url: `YOUR_READYPLAYERME_URL_HERE.glb`,
  body: "F", // or "M" for male
  avatarMood: "happy", // neutral, happy, sad, angry, love
  lipsyncLang: "en",
});
```

Get free avatars at [Ready Player Me](https://readyplayer.me/)

## 📱 Features to Demo

✅ **3D Talking Avatar** - Real 3D character with facial animations
✅ **Avatar Toggle** - Switch between 3D and 2D modes
✅ **Voice Input** - Click mic and speak
✅ **Chat Interface** - Type or use voice
✅ **Smart Responses** - Context-aware answers
✅ **Documentation Sources** - Auto-referenced docs
✅ **Dark Mode** - Toggle in browser
✅ **Responsive Design** - Works on mobile

## 🎨 UI Layout

```
┌─────────────────────────────────────────┐
│         🤖 AI Support Avatar            │
├──────────────┬──────────────────────────┤
│              │  User: How do I...?      │
│   Avatar     │  AI: Here's how...       │
│   Display    │  [Input box] [Send]      │
│              │                          │
└──────────────┴──────────────────────────┘
│        🎤 Voice Input                   │
└─────────────────────────────────────────┘
│     📚 Documentation Sources            │
│  • API Authentication Guide             │
│  • Token Setup                          │
└─────────────────────────────────────────┘
```

## 🚀 Deployment

### Vercel (Recommended)

```bash
pnpm build
# Deploy to Vercel
```

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm install -g pnpm
RUN pnpm install
RUN pnpm build
CMD ["pnpm", "start"]
```

## 💡 Extension Ideas

- [ ] Connect to ChatGPT/Claude API
- [ ] Add user authentication
- [ ] Implement conversation history
- [ ] Add file upload
- [ ] Integrate D-ID/HeyGen for real avatars
- [ ] Add analytics dashboard
- [ ] Multi-language support
- [ ] Export chat transcripts

## 🎓 Demo Script

1. **Open app** → Show clean interface with animated 2D avatar
2. **Type question** → "How do I configure API authentication?"
3. **Watch avatar animate** → 2D avatar "speaks" as response appears
4. **Show response** → Step-by-step answer appears
5. **Click microphone** → Enable voice input
6. **Speak question** → "Rate limits"
7. **Show sources** → Documentation references below
8. **Optional: Toggle to 3D** → Click "Switch to 3D" to show realistic avatar
9. **Wait for 3D load** → Takes 10-15 seconds, very impressive when loaded
10. **Explain architecture** → Simple mock API, 3D avatar, easy to extend

**Pro Tip:** If presenting with unreliable internet, stick with the 2D avatar which loads instantly and looks great!

## 🐛 Troubleshooting

**Voice not working?**
- Use Chrome/Edge/Safari
- Grant microphone permissions
- Check browser console for errors

**3D Avatar not loading?**
- Wait 10-15 seconds for initial load
- Check browser console for errors (F12)
- Try a different browser (Chrome works best)
- Check internet connection
- **Solution:** Use 2D mode instead - it works perfectly!

**Build errors?**
- Delete `node_modules` and `.next`
- Run `pnpm install` again
- Check Node.js version (should be 20+)

**Styling issues?**
- Clear browser cache
- Check Tailwind CSS configuration
- Verify globals.css is imported

## 📊 Technical Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Voice | Web Speech API |
| Package Manager | PNPM |

## 🎯 Judging Points to Highlight

✅ **Clean Architecture** - Easy to understand and extend
✅ **3D Avatar Integration** - Professional 3D character with animations
✅ **Real Voice Input** - Browser-based speech recognition
✅ **Production Ready** - Deployable to Vercel immediately
✅ **Extensible** - Simple API swap for real backend
✅ **User Experience** - Clean, intuitive interface with visual appeal
✅ **Documentation** - Well-documented codebase
✅ **No Backend Required** - Runs entirely in browser

---

**Good luck with your hackathon! 🚀**
