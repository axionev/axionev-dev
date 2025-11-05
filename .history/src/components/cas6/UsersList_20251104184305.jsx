import React, { useState, useEffect } from "react";

const UsersList = () => {
    const [ users, setUsers ] = useState([])

   useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((res) => res.json())
            .then((data) => setUsers(data))
            .catch((error) => console.log(error))
            
    }, [])
    console.log(users)

    return (
        <div>
            <h3>Users List</h3>
           {users?.map((user,id)=> (
            <div>
            <p key={id}>Name:{user.name}</p>
            <p>Company: {user.company.name}</p>
            </div>
           ))}
        </div>
    )
}

export default UsersList