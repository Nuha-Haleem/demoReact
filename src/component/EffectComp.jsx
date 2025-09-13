
import React from "react";
import {useEffect}from  "react";


function stateComp(){
  const [value, setValue] = useState (0);

  useEffect(() => {
document.title = `Value: ${value}`;
  }, [value]);

  return(
    <div>
      <button onClick={() => setValue(value + 1)}> Click me</button>

    </div>
  )
}
export default stateComp;