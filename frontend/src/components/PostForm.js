import React, { useState } from "react";

function PostForm({ onPost }) {
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content) return;

    // バックエンドにPOST
    await fetch(`http://localhost:8000/posts?content=${encodeURIComponent(content)}`, {
      method: "POST",
    });

    onPost(); // 親コンポーネントに更新を通知
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write something..."
      />
      <button type="submit">Post</button>
    </form>
  );
}

export default PostForm;