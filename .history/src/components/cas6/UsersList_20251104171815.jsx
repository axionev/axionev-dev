import React, {useState, useEffect} from "react";

const UsersList = () => {
    const {user, setUsers} = useState([])

    useEffect(()=>{
fetch('https://jsonplaceholder.typicode.com/users')
    },[])

    return(
        <div></div>
    )
}

export default UsersList