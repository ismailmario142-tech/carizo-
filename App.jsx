
import React, { useState } from "react";

export default function App(){
  const [count, setCount] = useState(0);
  return (
    <div className="p-4">
      <h1>ROHBA App Demo</h1>
      <button onClick={()=>setCount(count+1)}>Click {count}</button>
    </div>
  );
}
