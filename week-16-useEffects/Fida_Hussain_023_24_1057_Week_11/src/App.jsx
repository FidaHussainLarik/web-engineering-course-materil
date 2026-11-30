import { useEffect, useMemo, useState } from "react";
import "./App.css";

const USERS_URL = "https://api.mydummyapi.com/users";
const SHOWS_URL = "https://api.tvmaze.com/search/shows?q=";
const EMPTY_USERS = [];

const startingItems = [
  { id: 1, name: "Field notes", price: 8, favorite: true },
  { id: 2, name: "Mechanical pencil", price: 12, favorite: false },
  { id: 3, name: "Color markers", price: 16, favorite: false },
];

function getAddressText(address) {
  if (typeof address === "string") return address;
  if (address && typeof address === "object") {
    return Object.values(address)
      .map((part) => (typeof part === "string" ? part : ""))
      .filter(Boolean)
      .join(", ");
  }
  return "";
}

function CounterActivity() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <article className="activity-card counter-card">
      <div className="card-heading">
        <span className="activity-index">01</span>
        <span className="eyebrow">Class activity</span>
      </div>
      <h3>Let the title follow state</h3>
      <p className="card-copy">
        An effect synchronizes the browser tab title whenever this count changes.
      </p>
      <div className="counter-display" aria-live="polite">
        <span className="counter-number">{count}</span>
        <span className="counter-caption">current count</span>
      </div>
      <button className="button button-dark" onClick={() => setCount((value) => value + 1)}>
        Increment count <span aria-hidden="true">↗</span>
      </button>
      <p className="micro-note">Look at the browser tab after clicking.</p>
    </article>
  );
}

function ItemsActivity() {
  const [items, setItems] = useState(startingItems);
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const isEmpty = items.length === 0;

  function removeItem(itemId) {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== itemId),
    );
  }

  function toggleFavorite(itemId) {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId ? { ...item, favorite: !item.favorite } : item,
      ),
    );
  }

  function addItem() {
    setItems((currentItems) => [
      ...currentItems,
      {
        id: Math.max(0, ...currentItems.map((item) => item.id)) + 1,
        name: "Pocket sketchbook",
        price: 10,
        favorite: false,
      },
    ]);
  }

  return (
    <article className="activity-card items-card">
      <div className="card-heading">
        <span className="activity-index">02</span>
        <span className="eyebrow">Class activity</span>
      </div>
      <h3>Calculate, don’t duplicate</h3>
      <p className="card-copy">
        The total and empty state are derived during render—no extra state or effect.
      </p>
      <ul className="item-list" aria-label="Sample stationery items">
        {items.map((item) => (
          <li className="item-row" key={item.id}>
            <span className="item-mark" aria-hidden="true">
              {item.favorite ? "✳" : "○"}
            </span>
            <span className="item-name">{item.name}</span>
            <span className="item-price">${item.price}</span>
            <button
              className="icon-button"
              onClick={() => toggleFavorite(item.id)}
              aria-label={`${item.favorite ? "Remove" : "Add"} ${item.name} ${item.favorite ? "from" : "to"} favorites`}
              title={item.favorite ? "Unfavorite item" : "Favorite item"}
            >
              {item.favorite ? "♥" : "♡"}
            </button>
            <button
              className="icon-button remove-button"
              onClick={() => removeItem(item.id)}
              aria-label={`Delete ${item.name}`}
              title="Delete item"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      {isEmpty ? (
        <p className="empty-inline">All cleared. Add an item to start again.</p>
      ) : (
        <div className="total-row">
          <span>{items.length} {items.length === 1 ? "item" : "items"}</span>
          <strong>Total <span>${total}</span></strong>
        </div>
      )}
      <button className="button button-outline" onClick={addItem}>
        <span aria-hidden="true">＋</span> Add sample item
      </button>
    </article>
  );
}

function UsersActivity() {
  const [retryKey, setRetryKey] = useState(0);
  const [request, setRequest] = useState({
    key: 0,
    status: "loading",
    users: [],
    error: "",
  });
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const status = request.key === retryKey ? request.status : "loading";
  const users = status === "success" ? request.users : EMPTY_USERS;
  const query = search.trim().toLocaleLowerCase();
  const filteredUsers = useMemo(
    () =>
      users.filter((user) => {
        const searchable = [
          user.name,
          user.email,
          getAddressText(user.address),
        ]
          .filter((value) => typeof value === "string")
          .join(" ")
          .toLocaleLowerCase();
        return searchable.includes(query);
      }),
    [query, users],
  );
  const selectedUser = users.find((user) => user.id === selectedId);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const response = await fetch(USERS_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`The user service returned HTTP ${response.status}.`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("The user service returned an unexpected response.");
        }

        setRequest({ key: retryKey, status: "success", users: data, error: "" });
      } catch (error) {
        if (controller.signal.aborted) return;
        setRequest({
          key: retryKey,
          status: "error",
          users: [],
          error: error instanceof Error ? error.message : "Unable to load users.",
        });
      }
    }

    void loadUsers();
    return () => controller.abort();
  }, [retryKey]);

  function retry() {
    const nextKey = retryKey + 1;
    setSelectedId(null);
    setRequest({ key: nextKey, status: "loading", users: [], error: "" });
    setRetryKey(nextKey);
  }

  return (
    <article className="activity-card users-card">
      <div className="card-heading">
        <span className="activity-index">03</span>
        <span className="eyebrow">Class activity</span>
      </div>
      <div className="users-title-row">
        <div>
          <h3>Find a person</h3>
          <p className="card-copy">
            Search live user data by name, email, or address.
          </p>
        </div>
        <span className="live-tag"><span /> live API</span>
      </div>
      <label className="field-label" htmlFor="user-search">Search users</label>
      <div className="search-field">
        <span aria-hidden="true">⌕</span>
        <input
          id="user-search"
          type="search"
          placeholder="Try a name, email, or city…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-describedby="user-search-hint"
        />
      </div>
      <p className="visually-hidden" id="user-search-hint">
        Results update as you type. Search covers name, email, and address.
      </p>
      <div className="user-results" aria-live="polite" aria-busy={status === "loading"}>
        {status === "loading" && (
          <div className="state-message">
            <span className="spinner" aria-hidden="true" />
            <span>Loading people…</span>
          </div>
        )}
        {status === "error" && (
          <div className="state-message error-message" role="alert">
            <span className="state-icon" aria-hidden="true">!</span>
            <div>
              <strong>Couldn’t load the user list</strong>
              <p>{request.error}</p>
              <button className="text-button" onClick={retry}>Try again <span aria-hidden="true">↗</span></button>
            </div>
          </div>
        )}
        {status === "success" && request.users.length === 0 && (
          <p className="empty-inline">The user service returned no people.</p>
        )}
        {status === "success" && request.users.length > 0 && filteredUsers.length === 0 && (
          <p className="empty-inline">No people match “{search.trim()}”. Try another search.</p>
        )}
        {status === "success" && filteredUsers.length > 0 && (
          <ul className="user-list" aria-label="Matching users">
            {filteredUsers.map((user, index) => (
              <li key={user.id ?? `${user.email}-${index}`}>
                <button
                  className={`user-option${user.id === selectedId ? " is-selected" : ""}`}
                  onClick={() => setSelectedId(user.id)}
                  aria-pressed={user.id === selectedId}
                >
                  <span className="user-avatar" aria-hidden="true">
                    {(user.name || "?").trim().charAt(0).toLocaleUpperCase()}
                  </span>
                  <span className="user-option-copy">
                    <strong>{user.name || "Unnamed person"}</strong>
                    <span>{user.email || "No email listed"}</span>
                  </span>
                  <span className="user-chevron" aria-hidden="true">↗</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {selectedUser && (
        <section className="user-detail" aria-label="Selected user details">
          <div className="detail-heading">
            <span className="eyebrow">Selected person</span>
            <button
              className="icon-button close-detail"
              onClick={() => setSelectedId(null)}
              aria-label="Close selected person details"
            >
              ×
            </button>
          </div>
          <h4>{selectedUser.name || "Unnamed person"}</h4>
          <dl>
            <div><dt>Email</dt><dd>{selectedUser.email || "Not provided"}</dd></div>
            <div><dt>Address</dt><dd>{getAddressText(selectedUser.address) || "Not provided"}</dd></div>
          </dl>
        </section>
      )}
    </article>
  );
}

function formatYear(premiered) {
  if (!premiered) return "Year not listed";
  const year = new Date(`${premiered}T00:00:00`).getFullYear();
  return Number.isNaN(year) ? "Year not listed" : String(year);
}

function MovieSearch() {
  const [search, setSearch] = useState("");
  const [retryKey, setRetryKey] = useState(0);
  const [request, setRequest] = useState({
    query: "",
    status: "idle",
    shows: [],
    error: "",
  });
  const trimmedQuery = search.trim();
  const currentRequest = request.query === trimmedQuery;
  const status = !trimmedQuery
    ? "idle"
    : currentRequest
      ? request.status
      : "waiting";

  useEffect(() => {
    const query = search.trim();
    if (!query) return undefined;

    const controller = new AbortController();
    const timerId = window.setTimeout(async () => {
      setRequest({ query, status: "loading", shows: [], error: "" });

      try {
        const response = await fetch(`${SHOWS_URL}${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`TVMaze returned HTTP ${response.status}.`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("TVMaze returned an unexpected response.");
        }

        setRequest({
          query,
          status: "success",
          shows: data.map((result) => result.show).filter(Boolean),
          error: "",
        });
      } catch (error) {
        if (controller.signal.aborted) return;
        setRequest({
          query,
          status: "error",
          shows: [],
          error: error instanceof Error ? error.message : "Unable to search shows.",
        });
      }
    }, 500);

    return () => {
      window.clearTimeout(timerId);
      controller.abort();
    };
  }, [search, retryKey]);

  function retry() {
    setRequest({
      query: trimmedQuery,
      status: "waiting",
      shows: [],
      error: "",
    });
    setRetryKey((value) => value + 1);
  }

  return (
    <section className="homework-section" id="homework" aria-labelledby="homework-title">
      <div className="homework-copy">
        <span className="eyebrow">Homework · API practice</span>
        <h2 id="homework-title">A better kind of <em>watchlist.</em></h2>
        <p>
          Search TVMaze by title. The 500 ms pause keeps requests calm while you type;
          outdated requests are cancelled when a new search begins.
        </p>
        <div className="homework-footnote">
          <span className="api-dot" aria-hidden="true" />
          No API key needed <span aria-hidden="true">·</span> Results from TVMaze
        </div>
      </div>

      <div className="show-search-panel">
        <label className="field-label" htmlFor="show-search">Show title</label>
        <div className="search-field show-search-field">
          <span aria-hidden="true">⌕</span>
          <input
            id="show-search"
            type="search"
            placeholder="Search a series…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-describedby="show-search-hint"
          />
          <kbd>500 ms</kbd>
        </div>
        <p className="visually-hidden" id="show-search-hint">
          Searches TVMaze after you pause typing for half a second.
        </p>
        <div className="show-results" aria-live="polite" aria-busy={status === "loading" || status === "waiting"}>
          {status === "idle" && (
            <div className="show-placeholder">
              <span className="placeholder-mark" aria-hidden="true">✳</span>
              <p>Your next favorite is one search away.</p>
            </div>
          )}
          {status === "waiting" && (
            <div className="state-message compact-state">
              <span className="spinner" aria-hidden="true" />
              <span>Waiting for you to finish typing…</span>
            </div>
          )}
          {status === "loading" && (
            <div className="state-message compact-state">
              <span className="spinner" aria-hidden="true" />
              <span>Finding shows…</span>
            </div>
          )}
          {status === "error" && (
            <div className="state-message error-message" role="alert">
              <span className="state-icon" aria-hidden="true">!</span>
              <div>
                <strong>That search didn’t work</strong>
                <p>{request.error}</p>
                <button className="text-button" onClick={retry}>Retry search <span aria-hidden="true">↗</span></button>
              </div>
            </div>
          )}
          {status === "success" && request.shows.length === 0 && (
            <p className="empty-inline">No shows found for “{trimmedQuery}”. Try another title.</p>
          )}
          {status === "success" && request.shows.length > 0 && (
            <ul className="show-list" aria-label={`TV shows matching ${trimmedQuery}`}>
              {request.shows.map((show) => (
                <li className="show-card" key={show.id}>
                  {show.image?.medium ? (
                    <img className="show-artwork" src={show.image.medium} alt="" loading="lazy" />
                  ) : (
                    <div className="show-artwork artwork-fallback" aria-hidden="true">✳</div>
                  )}
                  <div className="show-info">
                    <h3>{show.name || "Untitled show"}</h3>
                    <p className="show-meta">
                      <span>{formatYear(show.premiered)}</span>
                      {typeof show.rating?.average === "number" && (
                        <span className="show-rating">★ {show.rating.average.toFixed(1)}</span>
                      )}
                    </p>
                    <ul className="genre-list" aria-label="Genres">
                      {show.genres?.length > 0
                        ? show.genres.map((genre) => <li key={genre}>{genre}</li>)
                        : <li>Genre not listed</li>}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Effects in Practice home">
          <span className="wordmark-icon" aria-hidden="true">e.</span>
          <span>FIELD NOTES <span className="wordmark-divider">/</span> REACT LAB</span>
        </a>
        <a className="header-link" href="#homework">Skip to homework <span aria-hidden="true">↘</span></a>
      </header>

      <section className="hero" id="top" aria-labelledby="page-title">
        <div className="hero-main">
          <div className="hero-kicker"><span className="hero-kicker-line" /> WEEK 16 <span>·</span> USE EFFECTS</div>
          <h1 id="page-title">Effects in<br /><em>practice.</em></h1>
          <p className="hero-description">
            Keep render pure. Reach for an effect when your component needs to talk to the outside world.
          </p>
          <a className="hero-cta" href="#activities">Explore the lab <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-aside" aria-label="Lesson principles">
          <span className="aside-label">THE GUIDING IDEA</span>
          <p>State shapes the screen.<br /><em>Effects connect it to the world.</em></p>
          <div className="aside-rule" />
          <div className="aside-foot">
            <span>01 — 03</span>
            <span>CLASS ACTIVITIES</span>
          </div>
          <span className="hero-spark" aria-hidden="true">✳</span>
        </div>
        <span className="hero-coordinate" aria-hidden="true">40°43′ N / 73°59′ W</span>
      </section>

      <section className="activities-section" id="activities" aria-labelledby="activities-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Start here · three small experiments</span>
            <h2 id="activities-title">Class activities</h2>
          </div>
          <span className="section-number">01 <span>/</span> 02</span>
        </div>
        <div className="activities-grid">
          <CounterActivity />
          <ItemsActivity />
          <UsersActivity />
        </div>
      </section>

      <MovieSearch />

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#top">
          <span className="wordmark-icon" aria-hidden="true">e.</span>
          <span>FIELD NOTES <span className="wordmark-divider">/</span> REACT LAB</span>
        </a>
        <span>Small effects. Thoughtful interfaces.</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
