import { useState } from 'react'

function SearchBox() {
  const [query, setQuery] = useState('')

  return (
    <div className="demo-content">
      <label className="field-label" htmlFor="catalogue-search">Search catalogue</label>
      <div className="search-field">
        <span aria-hidden="true" className="search-icon">⌕</span>
        <input
          id="catalogue-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search catalogue..."
        />
      </div>
      <p className="field-hint">Input value in state: <strong>{query ? `"${query}"` : 'empty string'}</strong></p>
    </div>
  )
}

export default SearchBox
