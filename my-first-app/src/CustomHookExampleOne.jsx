import React, { useState } from 'react';
import useTitleHook from './useTitleHook';

const CustomHookExampleOne = () => {
  // Move useState INSIDE the component
  const [count, setCount] = useState(0);

  useTitleHook(count);

  return (
    <div>
    <h1>CustomHookExampleOne</h1>
      <button onClick={() => setCount((prevCount)=>prevCount+1)}>Count: {count}</button>


    </div>
  );
};

export default CustomHookExampleOne;
