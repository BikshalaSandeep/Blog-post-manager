import PostItem from "./PostItem";

function PostList({ posts, updatePost, deletePost }) {
  if (posts.length === 0) {
    return <p>No posts available.</p>;
  }

  return (
    <div>
      {posts.map((post) => (
        <PostItem
          key={post.id}
          post={post}
          updatePost={updatePost}
          deletePost={deletePost}
        />
      ))}
    </div>
  );
}

export default PostList;
