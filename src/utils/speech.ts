import { defineStore } from "pinia";
export const isSpeechSupported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
export const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
export const useVoiceStore = defineStore("voice", {
  state: () => ({
    isListening: false,
    lastResult: null,
    error: null,
  }),
  actions: {
    startListening() {
      this.isListening = true;
    },
    setResult(text) {
      this.lastResult = text;
    },
    setError(err) {
      this.error = err;
    },
  },
});
