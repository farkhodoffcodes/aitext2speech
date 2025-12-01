# AI Voice Studio 🎭

An advanced AI-powered Text-to-Speech website with ultra-realistic voice synthesis, emotional expression, and dynamic visualizations.

<img src="./image.png" alt="photo" />

## ✨ Features

### 🎵 **Ultra-Realistic Voice Synthesis**
- **ElevenLabs Integration**: Industry-leading voice quality with emotional depth
- **Azure TTS Fallback**: Microsoft's neural voices for consistent quality
- **Multi-speaker Support**: Male and female voices with distinct personalities
- **Emotional Expression**: 6 emotion types (Happy, Angry, Sad, Shy, Excited, Neutral)

### 🎨 **Advanced Visualizations**
- **Real-time Waveform**: Dynamic bars that respond to actual audio frequencies
- **Emotion Indicators**: Color-coded pulsing animations based on selected emotion
- **Audio Level Meters**: Live intensity visualization
- **Frequency Spectrum**: Detailed audio analysis display

### 🌍 **Global Language Support**
- **Multiple Accents**: English (US/UK), French, Spanish, Arabic, Uzbek
- **Neural Voices**: High-quality, natural-sounding speech
- **Cultural Adaptation**: Context-aware voice modulation

### ⚡ **Performance & UX**
- **Dark Theme**: Sleek black interface with orange accents
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Real-time Feedback**: Loading states and progress indicators
- **Accessibility**: ARIA labels and keyboard navigation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-voice-studio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (Optional - for enhanced voice quality)
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` and add your API keys:
   ```env
   ELEVENLABS_API_KEY=your_elevenlabs_api_key
   AZURE_TTS_KEY=your_azure_tts_key
   GOOGLE_TTS_KEY=your_google_tts_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:3000
   ```

## 🎯 API Keys Setup

### ElevenLabs (Recommended for best quality)
1. Visit [ElevenLabs](https://elevenlabs.io/)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Add to `.env.local`: `ELEVENLABS_API_KEY=your_key_here`

### Azure Cognitive Services (Fallback)
1. Visit [Azure Portal](https://portal.azure.com/)
2. Create a Cognitive Services resource
3. Get your subscription key
4. Add to `.env.local`: `AZURE_TTS_KEY=your_key_here`

### Google Cloud TTS (Optional)
1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Enable Text-to-Speech API
3. Create credentials
4. Add to `.env.local`: `GOOGLE_TTS_KEY=your_key_here`

## 🎨 Customization

### Voice Selection
The app includes carefully selected voices for optimal emotional expression:

- **Female Voices**: Rachel (natural), Domi (expressive), Bella (emotional)
- **Male Voices**: Drew (calm), Antoni (gentle), Arnold (energetic)

### Emotion Mapping
- **Happy**: Cheerful, lively intonation
- **Angry**: Strong, frustrated delivery
- **Sad**: Soft, sorrowful expression
- **Shy**: Gentle, quiet modulation
- **Excited**: Energetic, enthusiastic speech
- **Neutral**: Natural, professional tone

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.0
- **Icons**: Heroicons
- **Audio Processing**: Web Audio API
- **TTS Services**: ElevenLabs, Azure TTS, Google TTS

## 📁 Project Structure

```
ai-voice-studio/
├── app/
│   ├── actions.ts              # Server actions for TTS
│   ├── components/
│   │   ├── TTSForm.tsx         # Main form component
│   │   ├── WaveformVisualizer.tsx # Audio visualization
│   │   └── ThemeToggle.tsx     # Dark/light theme toggle
│   ├── globals.css             # Global styles & animations
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── .env.example                # Environment variables template
└── README.md                   # This file
```

## 🎵 Voice Quality Comparison

| Service | Quality | Emotions | Speed | Cost |
|---------|---------|----------|-------|------|
| ElevenLabs | ⭐⭐⭐⭐⭐ | Excellent | Fast | Free tier available |
| Azure TTS | ⭐⭐⭐⭐ | Good | Fast | Free tier available |
| Google TTS | ⭐⭐⭐ | Basic | Fast | Free |

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
The app is compatible with any platform supporting Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **ElevenLabs** for providing ultra-realistic voice synthesis
- **Microsoft Azure** for high-quality neural voices
- **Google Cloud** for reliable TTS services
- **Heroicons** for beautiful UI icons

---

**Experience the future of voice synthesis with AI Voice Studio! 🎭✨**
