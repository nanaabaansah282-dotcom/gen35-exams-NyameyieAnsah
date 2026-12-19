import { useState } from "react";

function Counter() {
  const[count,setCount]=useState(0);


  // Step 1: the count state

  return (
    <div>
      <p>Count: {count}</p>
      <button onclick={setCount(count++)}>+</button>
      <button onclick={setCount(count--)}>-</button>
      <button onclick={setCount(0)}>Reset</button>
      {/* Step 1: <p>Count: ...</p> */}
      {/* Step 2: the + button */}
      {/* Step 3 and 4: the - button */}
      {/* Step 5: the Reset button */}
    </div>
  );
}

export { Counter };
