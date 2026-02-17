// Voice Command Recognition and Processing

class VoiceRecognitionService {
  constructor() {
    this.recognition = null;
    this.isListening = false;
    this.onResults = null;
    this.onError = null;
    this.language = 'en-US';
    this.pendingRestart = false;
    this.pendingLanguage = null;
    this.initializeRecognition();
  }

  initializeRecognition() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn(
        'Speech Recognition API not supported in this browser'
      );
      return;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.lang = this.language;

    this.recognition.onstart = () => {
      this.isListening = true;
    };

    this.recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalTranscript += transcript + ' ';
        } else {
          interimTranscript += transcript;
        }
      }

      const transcript = finalTranscript || interimTranscript;
      const confidence = event.results[event.results.length - 1][0].confidence;

      if (this.onResults) {
        this.onResults({
          transcript: transcript.trim(),
          confidence: confidence || 0.5,
          isFinal: finalTranscript.length > 0,
          language: this.language,
        });
      }
    };

    this.recognition.onerror = (event) => {
      // Suppress abort errors when we intentionally restart for language change
      if (event && event.error === 'aborted' && this.pendingRestart) {
        // ignore
        return;
      }

      const errorMessage = `Speech recognition error: ${event.error}`;
      if (this.onError) {
        this.onError(errorMessage);
      }
    };

    this.recognition.onend = () => {
      // recognition stopped. If a restart is pending (language change), restart now.
      this.isListening = false;
      if (this.pendingRestart) {
        this.pendingRestart = false;
        const newLang = this.pendingLanguage || this.language;
        this.pendingLanguage = null;
        try {
          this.recognition.lang = newLang;
          this.language = newLang;
          this.recognition.start();
        } catch (err) {
          console.warn('Failed to restart recognition after language change', err);
        }
      }
    };
  }

  start(onResults, onError) {
    if (!this.recognition) {
      const error = 'Speech Recognition not supported';
      if (onError) onError(error);
      return;
    }

    if (this.isListening) {
      return;
    }

    this.onResults = onResults;
    this.onError = onError || null;
    try {
      this.recognition.start();
    } catch (err) {
      const error = 'Failed to start speech recognition';
      if (onError) onError(error);
    }
  }

  stop() {
    if (this.recognition && this.isListening) {
      try {
        // Use stop() to allow final results rather than aborting abruptly
        this.recognition.stop();
      } catch (err) {
        try {
          this.recognition.abort();
        } catch (e) {
          console.debug('Failed to abort recognition fallback', e);
        }
      }
      this.isListening = false;
    }
  }

  setLanguage(language) {
    // Map language codes to full locales
    const languageMap = {
      'en': 'en-US',
      'hi': 'hi-IN',
      'es': 'es-ES',
      'fr': 'fr-FR',
      'de': 'de-DE',
      'en-US': 'en-US',
      'hi-IN': 'hi-IN',
      'es-ES': 'es-ES',
      'fr-FR': 'fr-FR',
      'de-DE': 'de-DE',
    };

    const mapped = languageMap[language] || 'en-US';

    if (!this.recognition) {
      this.language = mapped;
      return;
    }

    // If currently listening, schedule a graceful restart. We avoid abort() visible errors.
    if (this.isListening) {
      this.pendingRestart = true;
      this.pendingLanguage = mapped;
      try {
        this.recognition.stop();
      } catch (err) {
        try {
          this.recognition.abort();
        } catch (e) {
          console.debug('Failed to abort recognition during language switch', e);
        }
      }
    } else {
      this.recognition.lang = mapped;
      this.language = mapped;
    }
  }

  isSupported() {
    return !!this.recognition;
  }

  isActive() {
    return this.isListening;
  }
}

// Create singleton instance
export const voiceService = new VoiceRecognitionService();
