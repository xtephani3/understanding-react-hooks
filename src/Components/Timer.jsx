import { useState, useEffect } from 'react';


export function Timer() {
  const [count, setCount] = useState(0);
  const [calculation, setCalculation] = useState(0);

  useEffect(() => {
    setCalculation(() => count * 2);
  }, [count]); // <- add the count variable here

  return (
    <>
    <div className='flex flex-col items-center m-[20px]'>
      <p>Count: {count}</p>
      <button className='bg-gray-500 w-[15px]' onClick={() => setCount((c) => c + 1)}>+</button>
      <p>Calculation: {calculation}</p>
      </div>
    </>
  );
}

  
