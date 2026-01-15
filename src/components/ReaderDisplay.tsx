import type { CSSProperties } from 'react'

type ReaderDisplayProps = {
  word?: string
  fontSize: number
}

const getFocusIndex = (word: string) => {
  // Odd length -> true middle, even length -> left-middle.
  return Math.floor((word.length - 1) / 2)
}

const ReaderDisplay = ({ word, fontSize }: ReaderDisplayProps) => {
  if (!word) {
    return (
      <div className="reader-display">
        <div className="reader-placeholder">Load text to start</div>
      </div>
    )
  }

  const focusIndex = getFocusIndex(word)
  const left = word.slice(0, focusIndex)
  const focus = word.charAt(focusIndex)
  const right = word.slice(focusIndex + 1)
  // Offset by focus index + half a character to center the red letter at 50vw.
  const offsetCh = focusIndex + 0.5

  return (
    <div className="reader-display">
      <div
        className="reader-word"
        style={
          {
            '--offset': `${offsetCh}ch`,
            '--font-size': `${fontSize}px`,
          } as CSSProperties
        }
      >
        <span className="reader-left">{left}</span>
        <span className="reader-focus">{focus}</span>
        <span className="reader-right">{right}</span>
      </div>
    </div>
  )
}

export default ReaderDisplay
