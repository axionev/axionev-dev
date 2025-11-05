import React, { useEffect } from "react";

const Welcome = () => {
    useEffect(() => {
console.log("Component mounted!")
    },[])
    return(
        <div>Welcome</div>
    )
}
export default Welcome
