function VoiceButton({
  text,
  language,
  onStop
}) {
  const languageMap = {
    EN: "en-US",
    DE: "de-DE",
    FR: "fr-FR",
    ES: "es-ES",
    JA: "ja-JP",
    ZH: "zh-CN",
    KO: "ko-KR",
    IT: "it-IT",
    PT: "pt-PT",
    RU: "ru-RU"
  };

  const speakText = () => {
    if (!text || !text.trim()) {
      return;
    }

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = languageMap[language] || "en-US";

    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    // Stop any currently playing speech
    window.speechSynthesis.cancel();

    // Start speaking
    window.speechSynthesis.speak(speech);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();

    if (onStop) {
      onStop();
    }
  };

  return (
    <div className="voice-buttons">
      <button
        type="button"
        onClick={speakText}
        disabled={!text}
      >
        🔊 Speak
      </button>

      <button
        type="button"
        onClick={stopSpeaking}
      >
        ⏹ Stop
      </button>
    </div>
  );
}

export default VoiceButton;