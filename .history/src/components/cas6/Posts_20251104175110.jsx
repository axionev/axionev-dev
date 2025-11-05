import React, { useEffect, useState } from "react";


const Posts = () => {
    const [posts, setPosts] = useState({})
    const [loading, setLoading] = useState(true)


    // useEffect(() => {
    //     async function fetchPosts() {
    //         const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    //         const data = await res.json();
    //         setPosts(posts)
    //         setLoading(false)
    //     }
    //     fetchPosts();
    // }, [])

    if(loading) return <p>Loading...</p>
    return (
        <div>
            {posts?.map((post, idx)=>(
                <p key={idx}>{post.title}</p>
            ))}
        </div>
    )
}

export default Posts;