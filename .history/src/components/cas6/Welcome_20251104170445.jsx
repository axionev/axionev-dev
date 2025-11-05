import React, { useEffect } from "react";

const Welcome = () => {
    const [count, setCount] = useState (0)
    useEffect(() => {
console.log("Component mounted!")
    },[])
    return(
        <div>Welcome</div>
    )
}
export default Welcome
