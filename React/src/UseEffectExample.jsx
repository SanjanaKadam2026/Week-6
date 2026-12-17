import { useState, useEffect } from "react";

function UseEffectExample() {
  const [count, setCount] = useState(0);


  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div className="container">
      <h1>React useEffect Hook</h1>

      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>

      <p>Click a button to update the count.</p>
      <p>Check your browser tab title too!</p>
    </div>
  );
}

export default UseEffectExample;
