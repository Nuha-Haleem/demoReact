
import React from "react";
import {useState}from  "react";

function stateComp(){
  const [value, setValue] = useState (0);
  return(
    <div>
      <h1>Value:{value}</h1>
      <button onClick={() => setValue(value + 1)}>Increment</button>
      <button onClick={() => setValue(value - 1)}>Decrement</button>

    </div>
  )
}
export default stateComp;