import React from 'react'
import enhancedCounter from './EnhancedCounter'

const OnHoverCounter = ({ count, increment }) => {
  return (
    <div>
        <h2>Hover Counter</h2>
      <p>Hover Count: {count}</p>
      <button onMouseEnter={increment}>Hover Me</button>
    </div>
  )
}

export default enhancedCounter(OnHoverCounter,10)