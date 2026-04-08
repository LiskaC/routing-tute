import { Link, useParams } from "react-router";
import { posts } from "./Blog";

export default function BlogPost() {
  // useParams reads the dynamic segment from the URL, e.g. /blog/2 → { postId: "2" }
  const { postId } = useParams();

  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return (
      <div>
        <h1>Post not found</h1>
        <Link to="/blog">← Back to Blog</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/blog">← Back to Blog</Link>
      <h1>{post.title}</h1>
      <p>{post.summary}</p>
    </div>
  );
}
