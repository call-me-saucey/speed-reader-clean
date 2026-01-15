import { useCallback, useEffect, useRef, useState } from "react";
import Controls from "./components/Controls";
import ReaderDisplay from "./components/ReaderDisplay";
import SearchBar from "./components/SearchBar";
import TextInputModal from "./components/TextInputModal";
import "./App.css";

const tokenize = (text: string) => {
  const trimmed = text.trim();
  return trimmed.length === 0 ? [] : trimmed.split(/\s+/);
};

function App() {
  const minWpm = 100;
  const maxWpm = 1200;
  const defaultWpm = 300;
  const minFontSize = 40;
  const maxFontSize = 180;
  const defaultFontSize = 96;

  const [rawText, setRawText] = useState("");
  const [words, setWords] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [wpm, setWpm] = useState(defaultWpm);
  const [wpmInput, setWpmInput] = useState(String(defaultWpm));
  const [fontSize, setFontSize] = useState(defaultFontSize);
  const [fontSizeInput, setFontSizeInput] = useState(
    String(defaultFontSize)
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [textDraft, setTextDraft] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchError, setSearchError] = useState(false);
  const [playbackVersion, setPlaybackVersion] = useState(0);

  const indexRef = useRef(0);

  const updateIndex = useCallback((value: number) => {
    indexRef.current = value;
    setCurrentIndex(value);
  }, []);

  const applyText = useCallback(
    (text: string) => {
      const tokens = tokenize(text);
      setRawText(text);
      setWords(tokens);
      setSearchQuery("");
      setSearchError(false);
      updateIndex(0);
      setPlaybackVersion((prev) => prev + 1);
      setIsPlaying(tokens.length > 0);
    },
    [updateIndex]
  );

  const handleTogglePlay = () => {
    if (!words.length) {
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    if (!words.length) {
      return;
    }
    updateIndex(0);
    setPlaybackVersion((prev) => prev + 1);
    setIsPlaying(true);
  };

  const handleOpenText = () => {
    setTextDraft(rawText);
    setIsModalOpen(true);
    setIsPlaying(false);
  };

  const handleModalSubmit = () => {
    applyText(textDraft);
    setIsModalOpen(false);
  };

  const handleFileSelected = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === "string" ? reader.result : "";
      applyText(text);
    };
    reader.readAsText(file);
  };

  const handleWpmChange = (value: number) => {
    if (!Number.isFinite(value)) {
      return;
    }
    const clamped = Math.min(maxWpm, Math.max(minWpm, Math.round(value)));
    setWpm(clamped);
    setWpmInput(String(clamped));
  };

  const handleFontSizeChange = (value: number) => {
    if (!Number.isFinite(value)) {
      return;
    }
    const clamped = Math.min(
      maxFontSize,
      Math.max(minFontSize, Math.round(value))
    );
    setFontSize(clamped);
    setFontSizeInput(String(clamped));
  };

  const handleWpmInputChange = (value: string) => {
    setWpmInput(value);
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) {
      return;
    }
    if (numeric < minWpm || numeric > maxWpm) {
      return;
    }
    setWpm(Math.round(numeric));
  };

  const handleWpmInputBlur = () => {
    const numeric = Number(wpmInput);
    if (!Number.isFinite(numeric)) {
      setWpmInput(String(wpm));
      return;
    }
    handleWpmChange(numeric);
  };

  const handleFontSizeInputChange = (value: string) => {
    setFontSizeInput(value);
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) {
      return;
    }
    if (numeric < minFontSize || numeric > maxFontSize) {
      return;
    }
    setFontSize(Math.round(numeric));
  };

  const handleFontSizeInputBlur = () => {
    const numeric = Number(fontSizeInput);
    if (!Number.isFinite(numeric)) {
      setFontSizeInput(String(fontSize));
      return;
    }
    handleFontSizeChange(numeric);
  };

  const findMatchStart = useCallback(
    (query: string) => {
      const queryWords = tokenize(query);
      if (!queryWords.length) {
        return null;
      }
      const normalizedWords = words.map((word) => word.toLowerCase());
      const normalizedQuery = queryWords.map((word) => word.toLowerCase());
      for (
        let i = 0;
        i <= normalizedWords.length - normalizedQuery.length;
        i += 1
      ) {
        let matched = true;
        for (let j = 0; j < normalizedQuery.length; j += 1) {
          if (normalizedWords[i + j] !== normalizedQuery[j]) {
            matched = false;
            break;
          }
        }
        if (matched) {
          return i;
        }
      }
      return null;
    },
    [words]
  );

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (!value.trim()) {
      setSearchError(false);
      return;
    }
    setIsPlaying(false);
    const matchIndex = findMatchStart(value);
    if (matchIndex === null) {
      setSearchError(true);
      return;
    }
    setSearchError(false);
    updateIndex(matchIndex);
    setPlaybackVersion((prev) => prev + 1);
    setIsPlaying(true);
  };

  useEffect(() => {
    indexRef.current = currentIndex;
  }, [currentIndex]);

  useEffect(() => {
    if (!isPlaying || words.length === 0) {
      return;
    }

    const intervalMs = 60000 / wpm;
    let lastTime = performance.now();
    let accumulator = 0;
    let rafId = 0;

    const step = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;
      accumulator += delta;

      // Accumulate elapsed time to keep WPM timing accurate and avoid drift.
      while (accumulator >= intervalMs) {
        accumulator -= intervalMs;
        const nextIndex = indexRef.current + 1;
        if (nextIndex >= words.length) {
          setIsPlaying(false);
          return;
        }
        updateIndex(nextIndex);
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, wpm, words.length, playbackVersion, updateIndex]);

  const currentWord = words[currentIndex];

  return (
    <div className="app">
      <ReaderDisplay word={currentWord} fontSize={fontSize} />
      <SearchBar
        value={searchQuery}
        hasError={searchError}
        onChange={handleSearchChange}
      />
      <Controls
        isPlaying={isPlaying}
        hasWords={words.length > 0}
        wpm={wpm}
        wpmInput={wpmInput}
        fontSize={fontSize}
        fontSizeInput={fontSizeInput}
        minWpm={minWpm}
        maxWpm={maxWpm}
        minFontSize={minFontSize}
        maxFontSize={maxFontSize}
        onTogglePlay={handleTogglePlay}
        onRestart={handleRestart}
        onOpenText={handleOpenText}
        onFileSelected={handleFileSelected}
        onWpmChange={handleWpmChange}
        onWpmInputChange={handleWpmInputChange}
        onWpmInputBlur={handleWpmInputBlur}
        onFontSizeChange={handleFontSizeChange}
        onFontSizeInputChange={handleFontSizeInputChange}
        onFontSizeInputBlur={handleFontSizeInputBlur}
      />
      <TextInputModal
        isOpen={isModalOpen}
        value={textDraft}
        onChange={setTextDraft}
        onSubmit={handleModalSubmit}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

export default App;
