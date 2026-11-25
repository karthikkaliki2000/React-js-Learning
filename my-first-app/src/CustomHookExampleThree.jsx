import React, { useState } from 'react';
import useCounterHook from './useCounterHook';

const CustomHookExampleThree = () => {
  // Move useState INSIDE the component
  const [count, increment,decrement,reset] = useCounterHook(10);

 

  return (
    <div>
    <h1>CustomHookExampleThree</h1>
     <h2> {count}</h2>

      <button onClick={increment}>increment</button>
            <button onClick={decrement}>decrement</button>
                  <button onClick={reset}>reset</button>



    </div>
  );
};

export default CustomHookExampleThree;
