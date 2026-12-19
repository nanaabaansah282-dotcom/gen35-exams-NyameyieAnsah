import { useState } from "react";

function SearchBox({ names }) {
  const[text,setText]=useState("")
  // Step 1: the text state

  return (
    <div>
      <input type="text" value={text} onchange></input>
      {/* Step 1: the input */}
      {/* Step 5: the Clear button */}
      {/* Step 2, 3 and 4: the list (or No results) */}
    </div>
  );
}

export { SearchBox };
