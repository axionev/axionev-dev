import React,{ useState } from "react";


const Counter = () => {
    const [count, setCount] = useState(0)
    console.log(count)



    return (
        <div>
            <p>You clicked {count} times</p>
            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => setCount(count - 1)}>-</button>
        </div>
    )
}

export default Counter;