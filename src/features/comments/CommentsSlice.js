import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
  loading: false,
  comments: [],
  error: "",
};

const fetchComments = createAsyncThunk("comments/fetchComments", () => {
  return axios
    .get("https://jsonplaceholder.typicode.com/comments")
    .then((response) => response.data);
});

const CommentsSlice = createSlice({
  name: "comments",
  initialState,
  reducer: {
    loading: (state) => {
      state.loading = true;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchComments.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchComments.success, (state, action) => {
      state.loading = false;
      state.comments = action.payload;
      state.error = "";
    });
    builder.addCase(fetchComments.pending, (state, action) => {
      state.loading = true;
      state.comments = [];
      state.error = action.error.message;
    });
  },
});

export default CommentsSlice.reducer;
