import { useState } from "react";

export const Counter = ({ step }: { step: number }) => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + step)}>Click me</button>
    </div>
  );
};
