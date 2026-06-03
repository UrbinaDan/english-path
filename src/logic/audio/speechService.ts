export function playPronunciation(text: string) {
  if (!("speechSynthesis" in window)) {
    console.warn("speechSynthesis not supported in this browser.");
    return;
  }
  
  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US"; // Use standard US English for MVP
  utterance.rate = 0.9;     // Slightly slower for learners
  
  window.speechSynthesis.speak(utterance);
}
