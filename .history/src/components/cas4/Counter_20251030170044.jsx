import React,{ useState } from "react";


const Counter = () => {
    const [count, setCount] = useState(0)
    console.log(count)



    return (
        <div>
            <p>You cliked{count} times</p>
            <button>+</button>
        </div>
    )
}

export default Counter;