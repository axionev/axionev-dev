import React, { useEffect, useState } from "react";

const Welcome = () => {
    const [count, setCount] = useState(0)

//     useEffect(() => {
// console.log("Component mounted!")
//     },[])


    useEffect(()=>{
console.log(`Count changed: ${count}`)
    },[count])

    return(
        <div>
            <p>Count {count}</p>
            <button onClick={() => setCount(count + 1)}>Increase</button>
        </div>
    )
}
export default Welcome
