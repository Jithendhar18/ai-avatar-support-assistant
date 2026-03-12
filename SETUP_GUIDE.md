# 🚀 Getting Started - Free AI Chat with Avatar

## Quick Start (Free with Groq)

### Step 1: Get a Free API Key

1. Go to [Groq Console](https://console.groq.com)
2. Sign up with Google or email
3. Go to API Keys section and create a new key
4. Copy the API key

### Step 2: Configure Your API Key

1. Open `apps/client/.env.local` (create it if it doesn't exist)
2. Add your Groq API key:
   ```
   NEXT_PUBLIC_GROQ_API_KEY=gsk_YOUR_KEY_HERE
   ```
3. Save the file

### Step 3: Run the Project

```bash
# From the project root
pnpm install
pnpm run dev
```

Open [localhost:3001](http://localhost:3001) in your browser.

## What Works Now

✅ **Chat Interface** - Ask questions and get AI responses  
✅ **Avatar Speech** - Avatar speaks responses using text-to-speech  
✅ **Facial Animations** - Avatar shows emotion (explaining, happy, thinking)  
✅ **Free API** - Groq provides millions of free tokens per month  
✅ **Fast Responses** - Groq's infrastructure is optimized for speed  

## Switching AI Providers

### To OpenAI (Paid)

1. Get an [OpenAI API key](https://platform.openai.com/api-keys)
2. Add to `.env.local`:
   ```
   NEXT_PUBLIC_OPENAI_API_KEY=sk_YOUR_KEY_HERE
   ```
3. Edit `apps/client/src/config/aiConfig.ts`:
   ```typescript
   export const AI_CONFIG: AIConfig = {
     ...defaultConfig,
     provider: "openai",  // ← Change from "groq"
     apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
   };
   ```

### To Local LLM (Ollama)

1. Install [Ollama](https://ollama.ai)
2. Run a model:
   ```bash
   ollama run llama2
   ```
3. Edit `apps/client/src/config/aiConfig.ts`:
   ```typescript
   export const AI_CONFIG: AIConfig = {
     ...defaultConfig,
     provider: "local",  // ← Change from "groq"
     endpoint: "http://localhost:11434/api/chat",
   };
   ```

### To Offline Mode (No API)

Edit `apps/client/src/config/aiConfig.ts`:
```typescript
export const AI_CONFIG: AIConfig = {
  ...defaultConfig,
  provider: "mock",  // ← Change from "groq"
};
```

No API key needed - uses predefined responses.

## Architecture

The system uses a **pluggable provider pattern**:

```
User Interface (ChatPanel)
         ↓
AI Service (aiService.ts)
         ↓ (selects based on config)
         ├─ GroqProvider (free)
         ├─ OpenAIProvider (paid)
         ├─ LocalLLMProvider (self-hosted)
         └─ MockProvider (offline)
```

**No UI changes needed when switching providers** - just change the config!

## Free AI Models Supported

### Groq (Recommended for Now)
- **llama-3.1-8b-instant** (default) - Fast, good quality
- **llama-3.1-70b-instant** - More capable, slightly slower
- **mixtral-8x7b-32768** - Very capable

### Local Options
- **Ollama** - Llama2, Mistral, Neural Chat, etc.
- **LM Studio** - Run any GGUF model
- **llama.cpp** - Direct inference

## Troubleshooting

**"API key not configured"**
- Make sure `.env.local` exists and has your key
- Restart `pnpm run dev` after adding the key

**"No response from API"**
- Check your API key is correct
- Verify internet connection (for free APIs)
- Try the `mock` provider to test UI

**Avatar not speaking**
- Try speaking from a different browser
- Some browsers require HTTPS for audio
- Check browser console for errors

## Costs

- **Groq**: Free (millions of tokens/month)
- **OpenAI**: $0.0005-0.003 per 1K tokens
- **Local LLM**: Free (runs on your machine)
- **Mock**: Free (no API needed)

## Next Steps

1. ✅ Set up with Groq (free & fast)
2. Customize the avatar appearance by modifying avatar GLB file
3. Add custom knowledge base to MockProvider
4. Implement conversation history context
5. Deploy to production with your chosen provider
