import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';

function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  const fetchPosts = () => {
    axios.get('/api/posts')
      .then(res => setPosts(res.data.filter(p => p.author && p.author._id && p.author._id === getUserId())))
      .catch(() => setPosts([]));
  };

  useEffect(() => {
    fetchPosts();
    // eslint-disable-next-line
  }, []);

  function getUserId() {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.id;
    } catch {
      return null;
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await axios.put(`/api/posts/${editingId}`, { title, content }, { headers: { Authorization: `Bearer ${token}` } });
      } else {
        await axios.post('/api/posts', { title, content }, { headers: { Authorization: `Bearer ${token}` } });
      }
      setTitle('');
      setContent('');
      setEditingId(null);
      fetchPosts();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving post');
    }
  };

  const handleEdit = (post) => {
    setTitle(post.title);
    setContent(post.content);
    setEditingId(post._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await axios.delete(`/api/posts/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      fetchPosts();
    } catch (err) {
      setError('Error deleting post');
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Your Posts</h2>
      <form onSubmit={handleSubmit} className="space-y-2 mb-6">
        <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="w-full border p-2 rounded" required />
        <textarea placeholder="Content (Markdown supported)" value={content} onChange={e => setContent(e.target.value)} className="w-full border p-2 rounded h-32" required />
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded">
          {editingId ? 'Update Post' : 'Create Post'}
        </button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setTitle(''); setContent(''); }} className="ml-2 text-gray-500">Cancel</button>}
      </form>
      <div className="space-y-4">
        {posts.map(post => (
          <div key={post._id} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">{post.title}</h3>
              <div>
                <button onClick={() => handleEdit(post)} className="text-blue-500 mr-2">Edit</button>
                <button onClick={() => handleDelete(post._id)} className="text-red-500">Delete</button>
              </div>
            </div>
            <ReactMarkdown className="prose max-w-none mt-2">{post.content}</ReactMarkdown>
          </div>
        ))}
        {posts.length === 0 && <div>No posts yet.</div>}
      </div>
    </div>
  );
}

export default Dashboard;
