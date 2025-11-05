import React from "react";

const Student = ({ student }) => {

    return (
        <div>
            <p>Name: {student.name1}</p>
            <p>Last Name: {student.lastName}</p>
            <p>College: {student.college}</p>
        </div>
    )
}

export default Student


