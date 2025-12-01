import ThemeToggle from "./components/ThemeToggle";
import TTSForm from "./components/TTSForm";
import { MicrophoneIcon, SparklesIcon } from "@heroicons/react/24/outline";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="flex justify-between items-center p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <MicrophoneIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">AI Voice Studio</h1>
            <p className="text-sm text-muted">Express yourself with emotion</p>
          </div>
        </div>
        <ThemeToggle />
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <SparklesIcon className="w-8 h-8 text-accent mr-3" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-accent to-orange-300 bg-clip-text text-transparent">
              Transform Text into Emotion
            </h2>
          </div>
          <p className="text-lg text-muted max-w-2xl mx-auto leading-relaxed">
            Experience the future of voice synthesis with customizable emotions, accents, and personalities.
            Create natural, expressive speech that captivates your audience.
          </p>
        </section>

        <hr className="border-border mb-12" />

        {/* TTS Form Section */}
        <section className="max-w-4xl mx-auto">
          <TTSForm />
        </section>

        <hr className="border-border mt-12 mb-8" />

        {/* Features Section */}
        <section className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center p-6 bg-card-bg rounded-lg border border-border">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
              <SparklesIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Emotional Intelligence</h3>
            <p className="text-muted text-sm">Express joy, anger, sadness, and more with natural voice modulation</p>
          </div>

          <div className="text-center p-6 bg-card-bg rounded-lg border border-border">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
              <MicrophoneIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Global Accents</h3>
            <p className="text-muted text-sm">Choose from multiple languages and regional accents</p>
          </div>

          <div className="text-center p-6 bg-card-bg rounded-lg border border-border">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Real-time Visualization</h3>
            <p className="text-muted text-sm">Watch your words come alive with animated waveforms</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-muted text-sm">
            <p>© 2024 AI Voice Studio. Powered by advanced neural networks.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
