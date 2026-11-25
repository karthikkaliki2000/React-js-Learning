import React, { useState } from 'react';
import useCounterHook from './useCounterHook';

const CustomHookExampleTwo = () => {
  // Move useState INSIDE the component
  const [count, increment,decrement,reset] = useCounterHook(0);

 

  return (
    <div>
    <h1>CustomHookExampleTwo</h1>
     <h2> {count}</h2>

      <button onClick={increment}>increment</button>
            <button onClick={decrement}>decrement</button>
                  <button onClick={reset}>reset</button>



    </div>
  );
};

export default CustomHookExampleTwo;
