// ============================================================
// STEP 5 — Dynamic segments + useParams
// ============================================================
// This component renders at "/blog/:postId".
// The ":postId" part of the route path is a dynamic segment —
// a placeholder that matches any value in that position.
//
//   URL visited     →  postId value
//   /blog/1         →  "1"
//   /blog/2         →  "2"
//   /blog/anything  →  "anything"
//
// useParams() returns an object whose keys match the names
// you gave to the dynamic segments in the route config.
// Here we destructure { postId } to get the value from the URL.
//
// We then use that value to look up the right post — in a
// real app this would typically be a fetch() call to an API.
// ============================================================

import { Link, useParams } from "react-router";
import { posts } from "./Blog";

export default function BlogPost() {
  // Read the ":postId" segment from the current URL.
  const { postId } = useParams();

  // Find the matching post. If the id doesn't exist we show
  // a friendly "not found" message instead of crashing.
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return (
      <div>
        <h1>Post not found</h1>
        <p>
          No post with id <code>{postId}</code> exists.
        </p>
        <Link to="/blog">← Back to Blog</Link>
      </div>
    );
  }

  return (
    <div>
      {/*
        <Link> here acts as a "back" button.
        It navigates to "/blog" without a page reload.
      */}
      <Link to="/blog">← Back to Blog</Link>

      <h1>{post.title}</h1>
      <p>{post.summary}</p>

      <p style={{ marginTop: "2rem", fontSize: "14px", opacity: 0.6 }}>
        Current URL: <code>/blog/{postId}</code> — the value{" "}
        <code>{postId}</code> was read from the URL via{" "}
        <code>useParams()</code>.
      </p>
    </div>
  );
}
