type TextInputModalProps = {
  isOpen: boolean
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  onClose: () => void
}

const TextInputModal = ({
  isOpen,
  value,
  onChange,
  onSubmit,
  onClose,
}: TextInputModalProps) => {
  if (!isOpen) {
    return null
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <h2>Paste or type text</h2>
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Paste or type text here"
          rows={8}
        />
        <div className="modal-actions">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button type="button" onClick={onSubmit}>
            Load Text
          </button>
        </div>
      </div>
    </div>
  )
}

export default TextInputModal
