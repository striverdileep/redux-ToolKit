import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchPosts } from "./PostsSlice";

function PostsView() {
  const dispatch = useDispatch();

  const { loading, posts, error } = useSelector((state) => state);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  if (loading) {
    return <h3>Loading posts...</h3>;
  }

  if (error) {
    return <h3>Error: {error}</h3>;
  }

  return (
    <div>
      <h2>Posts</h2>
      {posts.map((post) => (
        <div key={post.id} >
          {post.title}
          <p>{post.body}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default PostsView;
