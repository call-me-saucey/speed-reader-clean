import type { ChangeEvent } from 'react'

type ControlsProps = {
  isPlaying: boolean
  hasWords: boolean
  wpm: number
  wpmInput: string
  fontSize: number
  fontSizeInput: string
  minWpm: number
  maxWpm: number
  minFontSize: number
  maxFontSize: number
  onTogglePlay: () => void
  onRestart: () => void
  onOpenText: () => void
  onFileSelected: (file: File) => void
  onWpmChange: (value: number) => void
  onWpmInputChange: (value: string) => void
  onWpmInputBlur: () => void
  onFontSizeChange: (value: number) => void
  onFontSizeInputChange: (value: string) => void
  onFontSizeInputBlur: () => void
}

const Controls = ({
  isPlaying,
  hasWords,
  wpm,
  wpmInput,
  fontSize,
  fontSizeInput,
  minWpm,
  maxWpm,
  minFontSize,
  maxFontSize,
  onTogglePlay,
  onRestart,
  onOpenText,
  onFileSelected,
  onWpmChange,
  onWpmInputChange,
  onWpmInputBlur,
  onFontSizeChange,
  onFontSizeInputChange,
  onFontSizeInputBlur,
}: ControlsProps) => {
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      onFileSelected(file)
    }
    event.target.value = ''
  }

  return (
    <div className="controls">
      <div className="controls-top">
        <button type="button" onClick={onTogglePlay} disabled={!hasWords}>
          {isPlaying ? 'Pause' : 'Start'}
        </button>
        <button type="button" onClick={onRestart} disabled={!hasWords}>
          Restart
        </button>
        <button type="button" onClick={onOpenText}>
          Paste / Edit
        </button>
        <label className="upload-button">
          Upload .txt
          <input type="file" accept=".txt" onChange={handleFileChange} />
        </label>
      </div>
      <div className="controls-bottom">
        <div className="controls-panel controls-font">
          <label htmlFor="font-size-input">Font Size</label>
          <input
            id="font-size-range"
            type="range"
            min={minFontSize}
            max={maxFontSize}
            step={2}
            value={fontSize}
            onChange={(event) => onFontSizeChange(Number(event.target.value))}
          />
          <input
            id="font-size-input"
            type="number"
            min={minFontSize}
            max={maxFontSize}
            step={2}
            value={fontSizeInput}
            onChange={(event) => onFontSizeInputChange(event.target.value)}
            onBlur={onFontSizeInputBlur}
          />
        </div>
        <div className="controls-panel controls-wpm">
          <label htmlFor="wpm-input">WPM</label>
          <input
            id="wpm-range"
            type="range"
            min={minWpm}
            max={maxWpm}
            step={10}
            value={wpm}
            onChange={(event) => onWpmChange(Number(event.target.value))}
          />
          <input
            id="wpm-input"
            type="number"
            min={minWpm}
            max={maxWpm}
            step={10}
            value={wpmInput}
            onChange={(event) => onWpmInputChange(event.target.value)}
            onBlur={onWpmInputBlur}
          />
        </div>
      </div>
    </div>
  )
}

export default Controls
