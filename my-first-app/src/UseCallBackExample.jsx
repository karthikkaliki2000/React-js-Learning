import React, { useState, useCallback } from 'react';

// 1. Wrap child components in React.memo to prevent unnecessary re-renders
const Title = React.memo(() => {
  console.log('Title rendered');
  return <h2>UseCallback Example Title</h2>;
});

// 2. Destructure props ({ text, number }) instead of receiving the whole props object
const Count = React.memo(({ text, number }) => {
  console.log(`Count rendered for ${text}`);
  return (
    <div>
      {text}: {number}
    </div>
  );
});

// 3. Destructure { clickHandler, children } and pass clickHandler to onClick
const Button = React.memo(({ clickHandler, children }) => {
  console.log(`Button rendered for ${children}`);
  return <button onClick={clickHandler}>{children}</button>;
});

const UseCallBackExample = () => {
  // 4. Hooks must be called INSIDE the functional component
  const [age, setAge] = useState(15);
  const [salary, setSalary] = useState(15000);

  // 5. Define the missing handler functions wrapped in useCallback
  const incrementAge = useCallback(() => {
    setAge((prevAge) => prevAge + 1);
  }, [age]);

  const incrementSalary = useCallback(() => {
    setSalary((prevSalary) => prevSalary + 1000);
  }, [salary]);

  return (
    <div>
      <Title />
      <Count text="Age" number={age} />
      <Button clickHandler={incrementAge}>Increment Age</Button>
      <Count text="Salary" number={salary} />
      <Button clickHandler={incrementSalary}>Increment Salary</Button>
    </div>
  );
};

export default UseCallBackExample;
