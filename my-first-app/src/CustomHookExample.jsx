import React, { useState } from 'react';
import useTitleHook from './useTitleHook';

const CustomHookExample = () => {
  // Move useState INSIDE the component
  const [count, setCount] = useState(0);

  useTitleHook(count);

  return (
    <div>
      <button onClick={() => setCount((prevCount)=>prevCount+1)}>Count: {count}</button>


    </div>
  );
};

export default CustomHookExample;
