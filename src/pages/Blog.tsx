import { Link } from "react-router";

// Simple hardcoded posts — in a real app these would come from an API
export const posts = [
  { id: "1", title: "Getting Started with React", summary: "An intro to React fundamentals." },
  { id: "2", title: "Understanding Components", summary: "How to think in components." },
  { id: "3", title: "State and Props", summary: "Managing data in React." },
];

export default function Blog() {
  return (
    <div>
      <h1>Blog</h1>
      <ul className="post-list">
        {posts.map((post) => (
          <li key={post.id}>
            {/* Link navigates to the dynamic route /blog/:postId */}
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
