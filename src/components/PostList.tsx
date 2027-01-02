import usePosts from "../hooks/usePosts";

const PostList = () => {
  const { data: posts, error } = usePosts();

  if (error) return <p>{error.message}</p>;

  return (
    <>
      <select className="form-control mb-3 mt-3">
        <option value=""></option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>
      <ul className="list-group">
        {posts?.map((post) => (
          <li key={post.id} className="list-group-item">
            {post.title}
          </li>
        ))}
      </ul>
    </>
  );
};

export default PostList;
