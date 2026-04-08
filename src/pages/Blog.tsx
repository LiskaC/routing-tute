// ============================================================
// STEP 4 — Nested routes + Link
// ============================================================
// This component renders at "/blog" (the blog index route).
// It lists posts and links to each one's individual page.
//
// <Link> is the router-aware replacement for a plain <a> tag.
// Using <Link> means the browser never does a full page reload
// — React Router handles the navigation entirely in JavaScript,
// which makes transitions instant.
//
// The URL for each post is built by embedding the post's id:
//   /blog/1
//   /blog/2
// That id is the "dynamic segment" — the next step.
// ============================================================

import { Link } from "react-router";

// In a real app these would be fetched from an API.
// We keep them here as a simple export so BlogPost.tsx
// can look up a post by its id.
export const posts = [
  { id: "1", title: "Getting Started with React", summary: "An intro to React fundamentals." },
  { id: "2", title: "Understanding Components", summary: "How to think in components." },
  { id: "3", title: "State and Props", summary: "Managing data in React." },
];

export default function Blog() {
  return (
    <div>
      <h1>Blog</h1>
      <p>
        Each post title below is a <code>&lt;Link&gt;</code>. Click one to
        navigate to that post's page — notice the URL changes to{" "}
        <code>/blog/:id</code>.
      </p>

      <ul className="post-list">
        {posts.map((post) => (
          <li key={post.id}>
            {/*
              We build the destination URL by interpolating post.id
              into the string. React Router will match this against
              the ":postId" dynamic segment defined in main.tsx.
            */}
            <Link to={`/blog/${post.id}`}>
              <h2>{post.title}</h2>
            </Link>
            <p>{post.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
