"use client"
import Counters from "./counter/page";
import { useState } from "react";

export default function counter() {
  const [count, setCount]= useState<number>(0);

  return (
    <div>
      <Counters/>


      <h1>
        COUNTER APP
      </h1>

      <h2>
        count: {count}
      </h2>

      <button onClick={() => setCount(count+1)}>
        Increase
      </button>
      <br />
      <button onClick={() => setCount(count-1)}>
        Decrease
      </button>
      <br />
      <button onClick={() => setCount(0)}>
        Reset
      </button>

    </div>
    
  )
}