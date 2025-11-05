import React from "react";


const Zdravo = ({name, lastName, age}) => {
    return(
        <div>
            <p>Hi and Welcome to my App your name is {name} {lastName}
            </p>
            <p>Your age is: {age}</p>
        </div>
    )
}

export default Zdravo