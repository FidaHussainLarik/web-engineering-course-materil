import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedTerm, setDebouncedTerm] = useState('')
  const [shows, setShows] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedTerm(searchTerm.trim())
    }, 500)

    return () => window.clearTimeout(timer)
  }, [searchTerm])

  useEffect(() => {
    if (!debouncedTerm) {
      return
    }

    const controller = new AbortController()

    async function searchShows() {
      setIsLoading(true)
      setError('')

      try {
        const response = await fetch(
          `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(debouncedTerm)}`,
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error(`Search failed (${response.status})`)
        }

        const data = await response.json()
        setShows(data.map((result) => result.show))
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setShows([])
          setError(fetchError.message || 'Could not load search results.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    searchShows()

    return () => controller.abort()
  }, [debouncedTerm, retryCount])

  return (
    <main className="app">
      <header className="hero">
        <p className="eyebrow">Movie & TV Search</p>
        <h1>Find your next watch</h1>
        <label htmlFor="movie-search">Search by title</label>
        <div className="search-box">
          <input
            id="movie-search"
            type="search"
            value={searchTerm}
            onChange={(event) => {
              const value = event.target.value
              setSearchTerm(value)
              setError('')
              setShows([])
              setIsLoading(Boolean(value.trim()))
            }}
            placeholder="Try 'Batman' or 'Friends'"
            autoComplete="off"
          />
          {isLoading && <span className="search-spinner" aria-label="Searching" />}
        </div>
      </header>

      <section className="results" aria-live="polite">
        {!searchTerm.trim() && (
          <div className="status idle">
            <span>Start typing</span>
            <p>Results will appear after you pause for a moment.</p>
          </div>
        )}

        {searchTerm.trim() && isLoading && (
          <div className="status">
            <span className="loading-spinner" />
            <p>Searching for “{debouncedTerm || searchTerm}”...</p>
          </div>
        )}

        {!isLoading && error && (
          <div className="status error">
            <h2>Something went wrong</h2>
            <p>{error}</p>
            <button type="button" onClick={() => setRetryCount((count) => count + 1)}>
              Try again
            </button>
          </div>
        )}

        {!isLoading && !error && debouncedTerm && shows.length === 0 && (
          <div className="status empty">
            <h2>No results found</h2>
            <p>Try another title or check the spelling.</p>
          </div>
        )}

        {!isLoading && !error && shows.length > 0 && (
          <>
            <p className="result-count">
              {shows.length} {shows.length === 1 ? 'result' : 'results'} for “{debouncedTerm}”
            </p>
            <div className="show-grid">
              {shows.map((show) => (
                <article className="show-card" key={show.id}>
                  {show.image ? (
                    <img src={show.image.medium || show.image.original} alt="" />
                  ) : (
                    <div className="poster-placeholder" aria-label="No poster available">
                      No poster
                    </div>
                  )}
                  <div className="show-info">
                    <h2>{show.name}</h2>
                    <p>{show.premiered?.slice(0, 4) || 'Year unavailable'}</p>
                    {show.genres?.length > 0 && (
                      <div className="genres">
                        {show.genres.slice(0, 3).map((genre) => (
                          <span key={genre}>{genre}</span>
                        ))}
                      </div>
                    )}
                    {show.rating?.average != null && (
                      <strong className="rating">★ {show.rating.average}</strong>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  )
}

export default App
