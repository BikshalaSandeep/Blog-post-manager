import { useState } from "react";

function PostItem({ post, updatePost, deletePost }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const [category, setCategory] = useState(post.category);

  const handleUpdate = () => {
    updatePost({ ...post, title, content, category });
    setIsEditing(false);
  };

  return (
    <div className="post">
      {isEditing ? (
        <>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          ></textarea>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="General">General</option>
            <option value="Tech">Tech</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="News">News</option>
          </select>
          <button onClick={handleUpdate}>💾 Save</button>
          <button onClick={() => setIsEditing(false)}>❌ Cancel</button>
        </>
      ) : (
        <>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <small>📌 {post.category}</small>
          <br />
          <button onClick={() => setIsEditing(true)}>✏️ Edit</button>
          <button onClick={() => deletePost(post.id)}>🗑 Delete</button>
        </>
      )}
    </div>
  );
}

export default PostItem;
