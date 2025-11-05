import React, { useEffect } from "react";

const Timer = () => {

useEffect(()=>{
const interval = setInterval(()=>{
    console.log("Tick...")
},2000)

return() =>{
    clearInterval(interval)
    console.log("Timer stopped!!!")
}
},[])

    return(
        <div>Timer is running</div>
    )
}

export default Timer