import { useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn HTML", done: false },
    { id: 2, text: "Learn CSS", done: true },
  ]);
  const [text, setText] = useState("");

  function add({id,text,done}){
    
  }
  // Step 2: a function to add a todo
  // Step 3: a function to flip done
  // Step 4: a function to delete a todo

  return (
    <div>
      {/* Step 2: the input and the Add button */}
      {/* Step 1, 3 and 4: the list */}
      {/* Step 5: the "left" count */}
    </div>
  );
}

export { TodoApp };
