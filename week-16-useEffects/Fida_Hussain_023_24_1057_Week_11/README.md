# Week 16 · Effects in practice

A small React lab for learning when an effect is useful, how to keep derived values out of state, and how to manage asynchronous requests.

## Run locally

```powershell
npm.cmd install
npm.cmd run dev
```

In PowerShell, use `npm.cmd` to avoid PowerShell's `npm.ps1` execution-policy block. In other shells, use `npm install` and `npm run dev`.

The app uses React and Vite. Validate the project with:

```powershell
npm.cmd run lint
npm.cmd run build
```

## What to explore

### Class activities

- **Title effect:** Increment the counter and watch the browser tab title become `Count: 1`, `Count: 2`, and so on. The `[count]` dependency array runs the effect after the initial render and again when `count` changes. An empty array `[]` runs it only after the component mounts, so it would not keep the title in sync with later count updates. Removing the dependency array makes the effect run after every render; the finished app restores `[count]`.
- **Derived data:** The stationery list uses state only for the items. `total` and `isEmpty` are calculated from that array during render. Try adding, deleting, and favoriting items; updates use `filter`, `map`, and new arrays/objects rather than mutating existing state.
- **Search users:** The user list loads from `https://api.mydummyapi.com/users`. Search by name, email, or address, then select a person to see their details. The effect checks `response.ok`, reports failures in the UI, supports retry, and aborts its request during cleanup.

### Homework: show search

Search for a series title using the keyless TVMaze endpoint. A request waits until typing has paused for about 500 ms. Changing the query clears the timer and aborts any in-flight request. Results include available artwork, title, year, genres, and rating; missing optional fields get a useful fallback. HTTP and network errors are shown with a retry action.

## Reproducing the user search states

- **Loading:** Reload with the browser's Network throttling set to **Slow 3G**; the user panel displays “Loading people…” while the request is pending.
- **Error:** Turn on the browser's **Offline** network mode and reload. The panel displays an error and a **Try again** action; turn the network back on before retrying.
- **Filtered results:** With the API online, wait for the user list to load, then type a name, email, or address fragment that appears in one of the returned rows. The list narrows as you type. Selecting a result opens its details.

The user and TVMaze APIs are public endpoints and require an internet connection.
