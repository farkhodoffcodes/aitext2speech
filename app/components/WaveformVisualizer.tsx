"use client";

import { useEffect, useState, useRef } from "react";

interface WaveformVisualizerProps {
  isPlaying: boolean;
  emotion: string;
  audioUrl?: string;
}

export default function WaveformVisualizer({ isPlaying, emotion, audioUrl }: WaveformVisualizerProps) {
  const [bars, setBars] = useState<number[]>(Array(32).fill(0.3));
  const [frequencyData, setFrequencyData] = useState<number[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (audioUrl && isPlaying) {
      initializeAudioAnalysis();
    } else if (!isPlaying) {
      // Reset to idle state
      setBars(Array(32).fill(0.3));
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [audioUrl, isPlaying]);

  const initializeAudioAnalysis = async () => {
    try {
      if (!audioUrl) return;

      // Create audio context
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();

      // Configure analyser
      analyserRef.current.fftSize = 256;
      analyserRef.current.smoothingTimeConstant = 0.8;

      // Create audio element and connect to analyser
      const audio = new Audio(audioUrl);
      const source = audioContextRef.current.createMediaElementSource(audio);
      source.connect(analyserRef.current);
      analyserRef.current.connect(audioContextRef.current.destination);

      // Start visualization
      visualize();

    } catch (error) {
      console.error("Audio analysis initialization failed:", error);
      // Fallback to animated bars
      fallbackAnimation();
    }
  };

  const visualize = () => {
    if (!analyserRef.current) return;

    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const updateVisualization = () => {
      analyserRef.current!.getByteFrequencyData(dataArray);

      // Process frequency data into visual bars
      const bars = [];
      const step = Math.floor(bufferLength / 32);

      for (let i = 0; i < 32; i++) {
        const start = i * step;
        const end = start + step;
        let sum = 0;

        for (let j = start; j < end; j++) {
          sum += dataArray[j];
        }

        const average = sum / step;
        const normalizedHeight = Math.max(0.1, average / 255); // Minimum height of 0.1
        bars.push(normalizedHeight);
      }

      setBars(bars);
      setFrequencyData(Array.from(dataArray));

      if (isPlaying) {
        animationRef.current = requestAnimationFrame(updateVisualization);
      }
    };

    updateVisualization();
  };

  const fallbackAnimation = () => {
    const interval = setInterval(() => {
      setBars(prev => prev.map(() => Math.random() * 0.6 + 0.2));
    }, 100);

    setTimeout(() => clearInterval(interval), 3000);
  };

  const getEmotionColor = (emotion: string) => {
    switch (emotion) {
      case "happy": return "bg-gradient-to-t from-yellow-400 to-yellow-200";
      case "angry": return "bg-gradient-to-t from-red-400 to-red-200";
      case "sad": return "bg-gradient-to-t from-blue-400 to-blue-200";
      case "shy": return "bg-gradient-to-t from-pink-400 to-pink-200";
      case "excited": return "bg-gradient-to-t from-purple-400 to-purple-200";
      default: return "bg-gradient-to-t from-orange-400 to-orange-200";
    }
  };

  const getEmotionGlow = (emotion: string) => {
    switch (emotion) {
      case "happy": return "shadow-yellow-400/50";
      case "angry": return "shadow-red-400/50";
      case "sad": return "shadow-blue-400/50";
      case "shy": return "shadow-pink-400/50";
      case "excited": return "shadow-purple-400/50";
      default: return "shadow-orange-400/50";
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6 p-8 bg-card-bg rounded-xl border border-border relative overflow-hidden visualizer-bg">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-accent/10" />
      </div>

      {/* Main Waveform */}
      <div className="flex items-center justify-center space-x-0.5 relative z-10">
        {bars.map((height, index) => (
          <div
            key={index}
            className={`wave-bar ${getEmotionColor(emotion)} rounded-full transition-all duration-75 ${
              isPlaying ? `opacity-100 shadow-lg ${getEmotionGlow(emotion)}` : "opacity-60"
            }`}
            style={{
              height: `${Math.max(8, height * 60)}px`,
              width: '3px',
              animationDelay: `${index * 0.05}s`,
              filter: isPlaying ? 'brightness(1.2)' : 'brightness(0.8)'
            }}
          />
        ))}
      </div>

      {/* Audio Level Indicator */}
      <div className="flex items-center space-x-4 relative z-10">
        <div className="flex space-x-1">
          {[1, 2, 3, 4, 5].map((level) => (
            <div
              key={level}
              className={`audio-level w-1 h-8 rounded-full transition-all duration-300 ${
                isPlaying && Math.random() > 0.3 ? `${getEmotionColor(emotion)} visualizer-glow` : 'bg-muted'
              }`}
              style={{
                animationDelay: `${level * 0.1}s`,
                opacity: isPlaying ? 0.8 : 0.3
              }}
            />
          ))}
        </div>
        <span className="text-xs text-muted font-medium">LEVEL</span>
      </div>

      {/* Emotion Indicator */}
      <div className="flex items-center space-x-3 relative z-10">
        <div className={`emotion-indicator w-4 h-4 rounded-full ${getEmotionColor(emotion).replace('bg-gradient-to-t', 'bg')} animate-pulse shadow-lg`} />
        <span className="text-sm font-medium text-foreground capitalize">
          {emotion} Mode Active
        </span>
      </div>

      {/* Frequency Spectrum */}
      {frequencyData.length > 0 && (
        <div className="w-full mt-4 relative z-10">
          <div className="flex items-end justify-center space-x-0.5 h-12 bg-background/50 rounded-lg p-2 border border-border/50">
            {frequencyData.slice(0, 128).filter((_, i) => i % 8 === 0).map((value, index) => (
              <div
                key={index}
                className={`frequency-bar ${getEmotionColor(emotion).replace('bg-gradient-to-t', 'bg')} rounded-sm transition-all duration-75 ${
                  isPlaying ? 'opacity-80 shadow-sm' : 'opacity-40'
                }`}
                style={{
                  height: `${Math.max(2, (value / 255) * 40)}px`,
                  width: '2px',
                  animationDelay: `${index * 0.02}s`,
                  filter: `hue-rotate(${index * 3}deg)`
                }}
              />
            ))}
          </div>
          <div className="text-xs text-muted text-center mt-2 font-medium">
            Real-time Frequency Analysis
          </div>
        </div>
      )}

      {/* Status and Controls */}
      <div className="flex items-center justify-between w-full relative z-10">
        <div className="text-xs text-muted">
          {isPlaying ? "🎵 Live Audio Analysis" : "⏸️ Standby Mode"}
        </div>
        <div className="flex space-x-2">
          <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`} />
          <span className="text-xs text-muted">
            {isPlaying ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-4 right-4 opacity-20">
        <div className="w-16 h-16 border border-accent rounded-full animate-spin" style={{ animationDuration: '8s' }} />
      </div>
      <div className="absolute bottom-4 left-4 opacity-20">
        <div className="w-12 h-12 border border-accent rounded-full animate-spin" style={{ animationDuration: '6s', animationDirection: 'reverse' }} />
      </div>
    </div>
  );
}