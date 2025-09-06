import { useState } from "react";

function PostForm({ addPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return alert("Please fill all fields");

    const newPost = {
      id: Date.now(),
      title,
      content,
      category,
    };

    addPost(newPost);
    setTitle("");
    setContent("");
    setCategory("General");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ display: "block", width: "100%", margin: "5px 0" }}
      />

      <textarea
        placeholder="Enter Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{ display: "block", width: "100%", margin: "5px 0" }}
      ></textarea>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ margin: "5px 0" }}
      >
        <option value="General">General</option>
        <option value="Tech">Tech</option>
        <option value="Lifestyle">Lifestyle</option>
        <option value="News">News</option>
      </select>

      <button type="submit">Add Post</button>
    </form>
  );
}

export default PostForm;
