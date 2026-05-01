import React, { useState } from "react";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

function App() {
  const [updateFlag, setUpdateFlag] = useState(false);

  const refreshPosts = () => setUpdateFlag(!updateFlag);

  return (
    <div>
      <h1>My SNS App</h1>
      <PostForm onPost={refreshPosts} />
      <PostList key={updateFlag} />
    </div>
  );
}

export default App;