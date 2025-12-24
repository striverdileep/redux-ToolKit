import { configureStore } from "@reduxjs/toolkit";

import PostsReducer from "./posts/PostsSlice";

const store = configureStore({
  reducer:PostsReducer
});

export default store;
