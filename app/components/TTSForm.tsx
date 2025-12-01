"use client";

import { useState, useRef } from "react";
import { generateSpeech } from "../actions";
import WaveformVisualizer from "./WaveformVisualizer";
import {
  MicrophoneIcon,
  PlayIcon,
  PauseIcon,
  ArrowDownTrayIcon,
  GlobeAltIcon,
  FaceSmileIcon,
  SpeakerWaveIcon,
  ClockIcon,
  AdjustmentsHorizontalIcon
} from "@heroicons/react/24/outline";

const accents = [
  { id: "en-US", name: "English (US)", flag: "🇺🇸" },
  { id: "en-GB", name: "English (UK)", flag: "🇬🇧" },
  { id: "fr-FR", name: "French", flag: "🇫🇷" },
  { id: "es-ES", name: "Spanish", flag: "🇪🇸" },
  { id: "ar-SA", name: "Arabic", flag: "🇸🇦" },
  { id: "uz-UZ", name: "Uzbek", flag: "🇺🇿" },
];

const emotions = [
  { id: "neutral", name: "Neutral", icon: "😐", color: "bg-gray-400" },
  { id: "happy", name: "Happy", icon: "😊", color: "bg-yellow-400" },
  { id: "angry", name: "Angry", icon: "😠", color: "bg-red-400" },
  { id: "sad", name: "Sad", icon: "😢", color: "bg-blue-400" },
  { id: "shy", name: "Shy", icon: "😊", color: "bg-pink-400" },
  { id: "excited", name: "Excited", icon: "🤩", color: "bg-purple-400" },
];

const voices = [
  { id: "female", name: "Female Voice", image: "https://picsum.photos/64/64?random=1", description: "Warm & Natural" },
  { id: "male", name: "Male Voice", image: "https://picsum.photos/64/64?random=2", description: "Deep & Confident" },
];

interface RecentItem {
  id: string;
  text: string;
  voice: string;
  accent: string;
  emotion: string;
  speed: number;
  pitch: number;
  audioUrl: string;
  timestamp: number;
}

export default function TTSForm() {
  const [text, setText] = useState("");
  const [voice, setVoice] = useState("female");
  const [accent, setAccent] = useState("en-US");
  const [emotion, setEmotion] = useState("neutral");
  const [speed, setSpeed] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [recent, setRecent] = useState<RecentItem[]>([]);
  const [ttsService, setTtsService] = useState<string>("ElevenLabs");
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleDownload = () => {
    if (!audioBlob) return;
    const url = URL.createObjectURL(audioBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `speech_${emotion}_${accent}.wav`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleAudioEnd = () => {
    setIsPlaying(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || text.length > 500) return;

    setIsLoading(true);
    try {
      const audioData = await generateSpeech(text, accent, emotion, voice, speed, pitch);
      const audioBlob = new Blob([audioData], { type: "audio/wav" });
      const audioUrl = URL.createObjectURL(audioBlob);
      setAudioUrl(audioUrl);
      setAudioBlob(audioBlob);

      // Add to recent
      const newItem: RecentItem = {
        id: Date.now().toString(),
        text: text.slice(0, 50) + (text.length > 50 ? "..." : ""),
        voice,
        accent,
        emotion,
        speed,
        pitch,
        audioUrl,
        timestamp: Date.now(),
      };
      setRecent(prev => [newItem, ...prev.slice(0, 4)]);
    } catch (error) {
      console.error("TTS Error:", error);
      alert("Failed to generate speech. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Text Input Section */}
      <div className="bg-card-bg rounded-xl p-6 border border-border">
        <div className="flex items-center mb-4">
          <MicrophoneIcon className="w-5 h-5 text-accent mr-2" />
          <h3 className="text-lg font-semibold">Text Input</h3>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 500))}
          placeholder="Enter your text here... Express your thoughts with emotion!"
          className="w-full h-32 p-4 bg-background border border-border rounded-lg text-foreground placeholder-muted resize-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200"
          required
        />
        <div className="flex justify-between items-center mt-2">
          <span className="text-sm text-muted">{text.length}/500 characters</span>
          <span className="text-xs text-muted">Max 500 chars</span>
        </div>
      </div>

      <hr className="border-border" />

      {/* Voice Selection */}
      <div className="bg-card-bg rounded-xl p-6 border border-border">
        <div className="flex items-center mb-6">
          <SpeakerWaveIcon className="w-5 h-5 text-accent mr-2" />
          <h3 className="text-lg font-semibold">Choose Your Voice</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {voices.map((v) => (
            <label key={v.id} className="cursor-pointer">
              <input
                type="radio"
                name="voice"
                value={v.id}
                checked={voice === v.id}
                onChange={(e) => setVoice(e.target.value)}
                className="sr-only"
              />
              <div className={`p-4 border-2 rounded-xl transition-all duration-200 ${
                voice === v.id
                  ? 'border-accent bg-accent/10 shadow-lg'
                  : 'border-border hover:border-accent/50'
              }`}>
                <div className="flex items-center space-x-4">
                  <img src={v.image} alt={v.name} className="w-16 h-16 rounded-full object-cover" />
                  <div>
                    <h4 className="font-semibold text-foreground">{v.name}</h4>
                    <p className="text-sm text-muted">{v.description}</p>
                  </div>
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      <hr className="border-border" />

      {/* Accent & Emotion Selection */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card-bg rounded-xl p-6 border border-border">
          <div className="flex items-center mb-4">
            <GlobeAltIcon className="w-5 h-5 text-accent mr-2" />
            <h3 className="text-lg font-semibold">Accent</h3>
          </div>
          <div className="space-y-2">
            {accents.map((a) => (
              <label key={a.id} className="flex items-center cursor-pointer p-3 rounded-lg hover:bg-accent/5 transition-colors">
                <input
                  type="radio"
                  name="accent"
                  value={a.id}
                  checked={accent === a.id}
                  onChange={(e) => setAccent(e.target.value)}
                  className="sr-only"
                />
                <span className="text-2xl mr-3">{a.flag}</span>
                <span className={`flex-1 ${accent === a.id ? 'text-accent font-semibold' : 'text-foreground'}`}>
                  {a.name}
                </span>
                {accent === a.id && <div className="w-2 h-2 bg-accent rounded-full"></div>}
              </label>
            ))}
          </div>
        </div>

        <div className="bg-card-bg rounded-xl p-6 border border-border">
          <div className="flex items-center mb-4">
            <FaceSmileIcon className="w-5 h-5 text-accent mr-2" />
            <h3 className="text-lg font-semibold">Emotion</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {emotions.map((e) => (
              <label key={e.id} className="cursor-pointer">
                <input
                  type="radio"
                  name="emotion"
                  value={e.id}
                  checked={emotion === e.id}
                  onChange={(e) => setEmotion(e.target.value)}
                  className="sr-only"
                />
                <div className={`p-4 rounded-xl border-2 transition-all duration-200 text-center ${
                  emotion === e.id
                    ? 'border-accent bg-accent/10 shadow-lg'
                    : 'border-border hover:border-accent/50'
                }`}>
                  <div className="text-3xl mb-2">{e.icon}</div>
                  <div className={`text-sm font-medium ${emotion === e.id ? 'text-accent' : 'text-foreground'}`}>
                    {e.name}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      <hr className="border-border" />

      {/* Audio Controls */}
      <div className="bg-card-bg rounded-xl p-6 border border-border">
        <div className="flex items-center mb-4">
          <AdjustmentsHorizontalIcon className="w-5 h-5 text-accent mr-2" />
          <h3 className="text-lg font-semibold">Audio Settings</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-3 text-foreground">
              Speed: {speed}x
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
            />
            <div className="flex justify-between text-xs text-muted mt-1">
              <span>0.5x</span>
              <span>2x</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-3 text-foreground">
              Pitch: {pitch}
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={pitch}
              onChange={(e) => setPitch(parseFloat(e.target.value))}
              className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
            />
            <div className="flex justify-between text-xs text-muted mt-1">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-border" />

      {/* Generate Button */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2 text-sm text-muted">
          <span>Powered by</span>
          <span className="font-semibold text-accent">{ttsService}</span>
          <div className="flex space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} className="text-accent">⭐</span>
            ))}
          </div>
        </div>

        <button
          type="submit"
          onClick={handleSubmit}
          disabled={isLoading || !text.trim()}
          className="btn-primary px-8 py-4 text-lg font-semibold rounded-xl flex items-center justify-center mx-auto min-w-[200px] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Generating Ultra-Realistic Speech...
            </>
          ) : (
            <>
              <MicrophoneIcon className="w-5 h-5 mr-2" />
              Generate Ultra-Realistic Speech
            </>
          )}
        </button>

        <p className="text-xs text-muted max-w-md mx-auto">
          Experience industry-leading voice synthesis with emotional depth and natural intonation
        </p>
      </div>

      {/* Audio Player Section */}
      {audioUrl && (
        <>
          <hr className="border-border" />
          <div className="bg-card-bg rounded-xl p-6 border border-border">
            <div className="flex items-center mb-4">
              <PlayIcon className="w-5 h-5 text-accent mr-2" />
              <h3 className="text-lg font-semibold">Generated Audio</h3>
            </div>

            {/* Waveform Visualizer */}
            <WaveformVisualizer isPlaying={isPlaying} emotion={emotion} audioUrl={audioUrl} />

            {/* Audio Controls */}
            <div className="flex items-center justify-center space-x-4 mt-6">
              <button
                onClick={handlePlayPause}
                className="btn-primary p-4 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <PauseIcon className="w-6 h-6" />
                ) : (
                  <PlayIcon className="w-6 h-6" />
                )}
              </button>

              <button
                onClick={handleDownload}
                className="btn-secondary p-4 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="Download"
              >
                <ArrowDownTrayIcon className="w-6 h-6" />
              </button>
            </div>

            {/* Hidden Audio Element */}
            <audio
              ref={audioRef}
              src={audioUrl}
              onEnded={handleAudioEnd}
              className="hidden"
            />
          </div>
        </>
      )}

      {/* Recent Generations */}
      {recent.length > 0 && (
        <>
          <hr className="border-border" />
          <div className="bg-card-bg rounded-xl p-6 border border-border">
            <div className="flex items-center mb-6">
              <ClockIcon className="w-5 h-5 text-accent mr-2" />
              <h3 className="text-lg font-semibold">Recent Generations</h3>
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {recent.map((item) => (
                <div key={item.id} className="bg-background rounded-lg p-4 border border-border">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <p className="text-sm text-foreground mb-2 line-clamp-2">
                        "{item.text}"
                      </p>
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="bg-accent/10 text-accent px-2 py-1 rounded-full">
                          {item.accent}
                        </span>
                        <span className="bg-accent/10 text-accent px-2 py-1 rounded-full">
                          {item.emotion}
                        </span>
                        <span className="bg-accent/10 text-accent px-2 py-1 rounded-full">
                          {item.voice}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        const audio = new Audio(item.audioUrl);
                        audio.play();
                      }}
                      className="btn-secondary p-2 rounded-lg hover:scale-105 transition-transform"
                      aria-label="Play"
                    >
                      <PlayIcon className="w-4 h-4" />
                    </button>
                  </div>
                  <audio controls className="w-full">
                    <source src={item.audioUrl} type="audio/wav" />
                  </audio>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}