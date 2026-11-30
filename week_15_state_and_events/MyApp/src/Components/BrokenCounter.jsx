function BrokenCounter() {
  let count = 0

  return (
    <div className="demo-content">
      <p className="demo-note">Click and watch the button. The console logs change, but this label stays at zero.</p>
      <button
        className="counter-display broken-counter"
        type="button"
        onClick={() => {
          count++
          console.log(count)
        }}
      >
        <span className="counter-caption">PLAIN VARIABLE</span>
        <span className="counter-value">{count}</span>
        <span className="counter-action">Click to increment <span aria-hidden="true">↗</span></span>
      </button>
    </div>
  )
}

export default BrokenCounter
