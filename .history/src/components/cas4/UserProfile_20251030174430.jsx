import React, {useState} from "react";

const UserProfile = () => {
    const [user, setUser] = useState({name:"Nick", age:25})
console.log(user)

    return(
        <div>
            <p>{}</p>
        </div>
    )
}
export default UserProfile;