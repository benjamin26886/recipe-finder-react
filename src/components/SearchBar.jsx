/**
 * SearchBar
 *
 * A "controlled component": the input doesn't keep its own internal state.
 * Instead, the parent passes the current `value` and an `onChange` handler.
 * That makes React state the single source of truth, so the parent can easily
 * debounce the text, clear it, or fill it with a suggestion chip.
 *
 * @param {{
 *   value: string,
 *   onChange: (newValue: string) => void,
 *   placeholder?: string
 * }} props
 */
export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search recipes by name (e.g. Arrabiata, Tacos, Curry)...',
}) {
  return (
    <div className="search-bar" role="search">
      <span className="search-icon" aria-hidden="true">
        🔍
      </span>
      <input
        type="search"
        className="search-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search recipes by name"
      />
      {value && (
        <button
          type="button"
          className="search-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}
