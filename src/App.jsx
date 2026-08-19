import React, { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <h1>Click Counter</h1>
      <p className="welcome">Welcome! Press the button below to increase the counter.</p>
      <div className="counter">{count}</div>
      <button className="btn" onClick={() => setCount(c => c + 1)}>
        Press me
      </button>
      <p className="hint">Each click increments the live counter.</p>
    </div>
  )
}
