"use client";

import { useReducer } from "react";

type State = {
    count: number;
}

type Action = 
| { type: "increment" }
| { type: "decrement" }
| { type: "reset" };


function reducer(state:State, action: Action): State{
    switch (action.type) {
        case "increment":
            return { count: state.count + 1 };
        
        case "decrement":
            return { count: state.count - 1 };

        case "reset":
            return { count: 0 }

            default:
                return state;
    }
}

export default function counters() {
    const [state, dispatch] = useReducer(reducer, {
        count: 0,
    });

    return (
        <div>
            <h1 className="text-red-500">
                {state.count}
            </h1>

            <button onClick={() => dispatch({ type: "increment" })}>
                +
            </button>

            <br />

            <button onClick={() => dispatch({ type:"decrement" })}>
                -
            </button>

            <br />

            <button onClick={() => dispatch({ type:"reset" })}>
                Reset
            </button>
        </div>
    )
}