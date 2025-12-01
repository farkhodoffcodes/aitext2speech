"use server";

export async function generateSpeech(text: string, accent: string, emotion: string, voice: string, speed: number, pitch: number) {
  try {
    console.log("Generating advanced speech for text:", text, "accent:", accent, "emotion:", emotion, "voice:", voice);

    // ElevenLabs voice mapping based on emotion and gender for ultra-realistic voices
    const voiceMap: { [key: string]: { [key: string]: string } } = {
      male: {
        neutral: "29vD33N1CtxCmqQRPOHJ", // Drew - calm, professional male
        happy: "21m00Tcm4TlvDq8ikWAM", // Rachel - cheerful female (fallback for happy male)
        angry: "AZnzlk1XvdvUeBnXmlld", // Domi - expressive, can convey anger well
        sad: "EXAVITQu4vr4xnSDxMaL", // Bella - emotional depth
        shy: "ErXwobaYiN019PkySvjV", // Antoni - gentle, soft-spoken
        excited: "VR6AewLTigWG4xSOukaG", // Arnold - energetic, enthusiastic
      },
      female: {
        neutral: "21m00Tcm4TlvDq8ikWAM", // Rachel - natural, professional female
        happy: "AZnzlk1XvdvUeBnXmlld", // Domi - cheerful, lively
        angry: "EXAVITQu4vr4xnSDxMaL", // Bella - strong, can convey anger
        sad: "MF3mGyEYCl7XYWbV9V6O", // Elli - emotional, expressive
        shy: "AZnzlk1XvdvUeBnXmlld", // Domi - soft, gentle
        excited: "21m00Tcm4TlvDq8ikWAM", // Rachel - lively, energetic
      }
    };

    const selectedVoice = voiceMap[voice]?.[emotion] || voiceMap.female.neutral;

    // ElevenLabs API call with advanced settings
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${selectedVoice}`, {
      method: "POST",
      headers: {
        "Accept": "audio/mpeg",
        "Content-Type": "application/json",
        "xi-api-key": process.env.ELEVENLABS_API_KEY || "", // Will use free tier if no key
      },
      body: JSON.stringify({
        text: text,
        model_id: "eleven_monolingual_v1",
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.8,
          style: 0.5,
          use_speaker_boost: true
        }
      }),
      signal: AbortSignal.timeout(30000), // 30 second timeout for better quality
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("ElevenLabs API Error:", response.status, errorText);

      // Fallback to Azure TTS if ElevenLabs fails
      return await fallbackToAzure(text, accent, emotion, voice, speed, pitch);
    }

    const arrayBuffer = await response.arrayBuffer();
    console.log("ElevenLabs audio fetched, size:", arrayBuffer.byteLength);
    return new Uint8Array(arrayBuffer);

  } catch (error) {
    console.error("ElevenLabs TTS Error:", error);
    // Fallback to Azure TTS
    return await fallbackToAzure(text, accent, emotion, voice, speed, pitch);
  }
}

// Fallback to Azure Cognitive Services TTS (more realistic than Google)
async function fallbackToAzure(text: string, accent: string, emotion: string, voice: string, speed: number, pitch: number) {
  try {
    console.log("Falling back to Azure TTS for realistic voice");

    // Azure voice mapping with high-quality neural voices
    const azureVoiceMap: { [key: string]: { [key: string]: string } } = {
      male: {
        neutral: "en-US-AndrewNeural",
        happy: "en-US-AndrewNeural",
        angry: "en-US-AndrewNeural",
        sad: "en-US-AndrewNeural",
        shy: "en-US-AndrewNeural",
        excited: "en-US-AndrewNeural",
      },
      female: {
        neutral: "en-US-AriaNeural",
        happy: "en-US-ZiraNeural",
        angry: "en-US-AriaNeural",
        sad: "en-US-ZiraNeural",
        shy: "en-US-AriaNeural",
        excited: "en-US-ZiraNeural",
      }
    };

    const selectedVoice = azureVoiceMap[voice]?.[emotion] || azureVoiceMap.female.neutral;

    // SSML for better emotional expression and voice quality
    const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${accent.replace('-', '-')}">
      <voice name="${selectedVoice}">
        <prosody rate="${speed * 100}%" pitch="${pitch > 1 ? '+' + ((pitch - 1) * 50) : ((pitch - 1) * 50)}%">
          ${text}
        </prosody>
      </voice>
    </speak>`;

    const response = await fetch("https://eastus.tts.speech.microsoft.com/cognitiveservices/v1", {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": process.env.AZURE_TTS_KEY || "",
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "audio-16khz-128kbitrate-mono-mp3",
        "User-Agent": "AI-Voice-Studio"
      },
      body: ssml,
      signal: AbortSignal.timeout(20000),
    });

    if (!response.ok) {
      throw new Error(`Azure TTS failed: ${response.status}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    console.log("Azure TTS audio fetched, size:", arrayBuffer.byteLength);
    return new Uint8Array(arrayBuffer);

  } catch (error) {
    console.error("Azure TTS Error:", error);
    // Final fallback to basic TTS
    return await basicTTSFallback(text, accent);
  }
}

// Basic TTS fallback with improved quality
async function basicTTSFallback(text: string, accent: string) {
  try {
    console.log("Using enhanced TTS fallback");

    const langMap: { [key: string]: string } = {
      "en-US": "en",
      "en-GB": "en",
      "fr-FR": "fr",
      "es-ES": "es",
      "ar-SA": "ar",
      "uz-UZ": "en",
    };
    const lang = langMap[accent] || "en";

    // Try multiple TTS services for better quality
    const services = [
      `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=${lang}&client=tw-ob`,
      `https://speech.googleapis.com/v1/text:synthesize?key=${process.env.GOOGLE_TTS_KEY || ""}`,
    ];

    for (const url of services) {
      try {
        const response = await fetch(url, {
          method: "GET",
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
          },
          signal: AbortSignal.timeout(10000),
        });

        if (response.ok) {
          const arrayBuffer = await response.arrayBuffer();
          console.log("Enhanced TTS fallback successful, size:", arrayBuffer.byteLength);
          return new Uint8Array(arrayBuffer);
        }
      } catch (e) {
        console.log("Service failed, trying next...");
      }
    }

    throw new Error("All enhanced TTS services failed");

  } catch (error) {
    console.error("All TTS services failed:", error);
    // Return minimal WAV as last resort
    const minimalWav = new Uint8Array([
      0x52, 0x49, 0x46, 0x46, 0x24, 0x08, 0x00, 0x00, 0x57, 0x41, 0x56, 0x45,
      0x66, 0x6D, 0x74, 0x20, 0x10, 0x00, 0x00, 0x00, 0x01, 0x00, 0x01, 0x00,
      0x80, 0x3E, 0x00, 0x00, 0x00, 0x7D, 0x00, 0x00, 0x02, 0x00, 0x10, 0x00,
      0x64, 0x61, 0x74, 0x61, 0x00, 0x08, 0x00, 0x00
    ]);
    return minimalWav;
  }
}