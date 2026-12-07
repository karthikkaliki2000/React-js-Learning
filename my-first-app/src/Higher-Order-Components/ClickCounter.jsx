import React from 'react'
import enhancedCounter from './EnhancedCounter'

const ClickCounter = ({ count, increment, name }) => {
  return (
    <div>

      <h2>Click Counter</h2>
      <p>Name: {name}</p>
      <p>Click Count: {count}</p>
      <button onClick={increment}>Click Me</button>
    </div>
  )
}

export default enhancedCounter(ClickCounter,5);