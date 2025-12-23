import { configureStore } from "@reduxjs/toolkit";
import CommentReducer from "./comments/CommentsSlice";
import PostsReducer from "./posts/PostsSlice";

const store = configureStore({
  posts: PostsReducer,
  comments: CommentReducer,
});

export default store;
