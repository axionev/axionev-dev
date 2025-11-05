import React, { useEffect, useState } from "react";


const Posts = () => {
    const [posts, setPosts] = useState({})
    const [loading, setLoading] = useState(true)


    useEffect(() => {
        async function fetchPosts() {
            const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
        }
    }, [])

    return (
        <div></div>
    )
}

export default Posts;