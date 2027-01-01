"use client"

import { useState } from "react";

export default function counter() {
  const [count, setCount]= useState<number>(0);

  return (
    <div>
      <h1>
        COUNTER APP
      </h1>

      <h2>
        count: {count}
      </h2>

      <button onClick={() => setCount(count+1)}>
        Increase
      </button>
      <hr />
      <button onClick={() => setCount(count-1)}>
        Decrease
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>

    </div>
  )
}