import { useState } from "react";
import VoiceButton from "./VoiceButton";

function Translator() {
  const [text, setText] = useState("");

  const [translatedText, setTranslatedText] =
    useState("");

  const [sourceLanguage, setSourceLanguage] =
    useState("EN");

  const [targetLanguage, setTargetLanguage] =
    useState("DE");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const translateText = async () => {
    if (!text.trim()) {
      setError("Please enter some text");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/translate",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            text: text,
            sourceLanguage: sourceLanguage,
            targetLanguage: targetLanguage
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Translation failed"
        );
      }

      setTranslatedText(data.translatedText);

    } catch (error) {
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  const swapLanguages = () => {
    const currentSource = sourceLanguage;

    setSourceLanguage(targetLanguage);
    setTargetLanguage(currentSource);

    const currentText = text;

    setText(translatedText);
    setTranslatedText(currentText);
  };

  return (
    <div className="translator-container">

      {/* Source Section */}

      <div className="language-section">

        <select
          value={sourceLanguage}
          onChange={(event) =>
            setSourceLanguage(event.target.value)
          }
        >
          <option value="EN">English</option>
          <option value="DE">German</option>
          <option value="FR">French</option>
          <option value="ES">Spanish</option>
          <option value="JA">Japanese</option>
          <option value="ZH">Chinese</option>
          <option value="KO">Korean</option>
        </select>

        <textarea
          placeholder="Enter text..."
          value={text}
          onChange={(event) =>
            setText(event.target.value)
          }
        />

        <div className="character-count">
          {text.length} characters
        </div>

      </div>


      {/* Swap Button */}

      <button
        className="swap-button"
        type="button"
        onClick={swapLanguages}
      >
        ⇄
      </button>


      {/* Target Section */}

      <div className="language-section">

        <select
          value={targetLanguage}
          onChange={(event) =>
            setTargetLanguage(event.target.value)
          }
        >
          <option value="EN-US">English</option>
          <option value="DE">German</option>
          <option value="FR">French</option>
          <option value="ES">Spanish</option>
          <option value="JA">Japanese</option>
          <option value="ZH">Chinese</option>
          <option value="KO">Korean</option>
        </select>

        <textarea
          placeholder="Translation will appear here..."
          value={translatedText}
          readOnly
        />

        <VoiceButton
          text={translatedText}
          language={targetLanguage}
        />

      </div>


      {/* Translate Button */}

      <button
        className="translate-button"
        type="button"
        onClick={translateText}
        disabled={loading}
      >
        {loading
          ? "Translating..."
          : "Translate"}
      </button>


      {/* Error Message */}

      {error && (
        <p className="error">
          {error}
        </p>
      )}

    </div>
  );
}

export default Translator;