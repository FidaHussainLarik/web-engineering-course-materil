import { useState } from 'react'

function WorkingCounter() {
  const [count, setCount] = useState(0)

  function handleTripleIncrement() {
    console.log('[Snapshot Log] count BEFORE setCount:', count)
    setCount((currentCount) => currentCount + 1)
    setCount((currentCount) => currentCount + 1)
    setCount((currentCount) => currentCount + 1)
    console.log('[Snapshot Log] count IMMEDIATELY AFTER setCount:', count, '(still snapshot)')
  }

  return (
    <div className="demo-content">
      <p className="demo-note">State updates re-render the component. Use the buttons to change the value.</p>
      <div className="working-counter">
        <span className="counter-caption">CURRENT COUNT</span>
        <output className="counter-value working-value" aria-live="polite">{count}</output>
        <div className="button-group">
          <button type="button" className="button button-secondary" onClick={() => setCount(count - 1)}>−1 Decrement</button>
          <button type="button" className="button button-secondary" onClick={() => setCount(count + 1)}>+1 Increment</button>
          <button type="button" className="button button-secondary" onClick={() => setCount(0)}>Reset</button>
          <button type="button" className="button button-primary triple-button" onClick={handleTripleIncrement}>+3 Triple (Updater Form)</button>
        </div>
      </div>
    </div>
  )
}

export default WorkingCounter
