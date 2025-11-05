import React, {useState} from "react";

const NewCard = () => {
    cost [liked, setLiked] = useState(false)

return(
    <div>
        <p>{liked ? "Liked" : "Not Liked"}</p>
        <button onClick={()=>setLiked(!liked)}>Toggle</button>
    </div>
)
}

export default NewCard