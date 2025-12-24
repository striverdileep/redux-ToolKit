import "./App.css";
import { useState } from "react";
import PostsView from "./features/posts/PostsView";
import { Provider } from "react-redux";
import store from "./features/Store";

function App() {
  const [showPost, setShowPost] = useState(false);

  return (
    <Provider store={store}>
      <div className="App">
        <h1>Welcome to posts</h1>

        <button
          onClick={() => {
            setShowPost(true);
          }}
        >
          Get Posts
        </button>

        <hr />

        {showPost && <PostsView />}
      </div>
    </Provider>
  );
}

export default App;
