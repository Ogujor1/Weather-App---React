import React, {useState, useEffect} from "react";

function BlogPage(){

  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [POST_ID, setPost_ID] = useState(null);
  const [commentLoading, setCommentLoading] = useState(false);


  useEffect(() => {
    const fetchPosts = async () => {
      const response = await fetch('https://dummyjson.com/posts?limit=10');
      const data = await response.json();

      setPosts(data.posts)
    }
    fetchPosts()
  }, [])

  useEffect(() => {
    setCommentLoading(true)
    const fetchEachPost = async () => {
      const response = await fetch(`https://dummyjson.com/posts/${POST_ID}/comments`);
      const data = await response.json()
      setComments(data)
      setCommentLoading(false)   
    }
    fetchEachPost()
  }, [POST_ID])

  if(commentLoading){
    <h3>Comment Loading...</h3>

    return ( 
    <div>
      <h3>Comment Section</h3>
      {comments.map((comment) => 
      <div>
        <h2>{comment.body}</h2>
        <h3>{comment.username}</h3>
      </div>
      )}
    </div>)
  }

  return(
    <div>
      {posts.map((post) => 
      <button onClick={()=>setPost_ID(post.id)}>
        <h1>{post.title}</h1>
      </button>)}
    </div>  
  )

};

export default BlogPage