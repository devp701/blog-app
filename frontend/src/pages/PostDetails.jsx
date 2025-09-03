import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';

function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    axios.get(`/api/posts/${id}`)
      .then(res => setPost(res.data))
      .catch(() => setPost(null));
  }, [id]);

  if (!post) return <div>Post not found.</div>;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-2">{post.title}</h1>
      <div className="text-gray-500 text-sm mb-4">by {post.author?.username || 'Unknown'} on {new Date(post.createdAt).toLocaleDateString()}</div>
      <ReactMarkdown className="prose max-w-none">{post.content}</ReactMarkdown>
      <Link to="/" className="text-blue-500 mt-4 inline-block">← Back to Home</Link>
    </div>
  );
}

export default PostDetails;
