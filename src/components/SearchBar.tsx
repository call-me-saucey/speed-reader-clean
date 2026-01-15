type SearchBarProps = {
  value: string
  hasError: boolean
  onChange: (value: string) => void
}

const SearchBar = ({ value, hasError, onChange }: SearchBarProps) => {
  return (
    <div className={`search-bar ${hasError ? 'search-error' : ''}`}>
      <input
        type="text"
        placeholder="Search phrase"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search phrase"
      />
    </div>
  )
}

export default SearchBar
