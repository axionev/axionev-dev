import React, {useState} from "react";

const UserProfile = () => {
    const [user, setUser] = useState({name:"Nick", age:25})
console.log(user)


    return(
        <div>
            <p>{user.name} - {user.age} </p>
            <button onClick={()=>setUser({...user, age: user.age + 1})}>increase age</button> // ova kazi mu na chatgbt da ti go objasni cekor po cekor linija po linija.
        </div>
    )
}
export default UserProfile;