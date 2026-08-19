import React, { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <h1>Live Button Count</h1>
      <div className="counter">{count}</div>
      <button className="btn" onClick={() => setCount(c => c + 1)}>
        Press me
      </button>
      <p className="hint">Each click increments the live counter.</p>
    </div>
  )
}
