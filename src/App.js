import { useState, useEffect } from "react";
import PostForm from "./PostForm";
import PostList from "./PostList";
import CategoryFilter from "./CategoryFilter";
import "./App.css";   // ✅ import CSS

function App() {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem("posts");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const addPost = (post) => setPosts([...posts, post]);

  const updatePost = (updated) =>
    setPosts(posts.map((p) => (p.id === updated.id ? updated : p)));

  const deletePost = (id) => setPosts(posts.filter((p) => p.id !== id));

  const filteredPosts =
    filter === "All" ? posts : posts.filter((p) => p.category === filter);

  return (
    <div className="container">
      <h1>📝 Blog Post Manager</h1>
      <PostForm addPost={addPost} />
      <CategoryFilter filter={filter} setFilter={setFilter} />
      <PostList
        posts={filteredPosts}
        updatePost={updatePost}
        deletePost={deletePost}
      />
    </div>
  );
}

export default App;
