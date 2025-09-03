import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Home() {

  const [posts, setPosts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('/api/posts')
      .then(res => {
        if (Array.isArray(res.data)) {
          setPosts(res.data);
        } else if (res.data && Array.isArray(res.data.posts)) {
          setPosts(res.data.posts);
        } else {
          setPosts([]);
          setError('Unexpected response from server.');
        }
      })
      .catch(() => {
        setPosts([]);
        setError('Failed to load posts.');
      });
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Recent Posts</h1>
      <div className="space-y-4">
        {Array.isArray(posts) && posts.map(post => (
          <div key={post._id} className="bg-white p-4 rounded shadow">
            <Link to={`/posts/${post._id}`} className="text-xl font-semibold hover:underline">{post.title}</Link>
            <div className="text-gray-500 text-sm">by {post.author?.username || 'Unknown'} on {new Date(post.createdAt).toLocaleDateString()}</div>
          </div>
        ))}
        {posts.length === 0 && <div>No posts yet.</div>}
        {error && <div className="text-red-500 text-sm">{error}</div>}
      </div>
    </div>
  );
}

export default Home;
