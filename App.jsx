import React, { useEffect, useState } from 'react';
import { api } from './api';

export default function App() {
    const [posts, setPosts] = useState([]);
    const [form, setForm] = useState({ title: '', content: '' });
    const [editingId, setEditingId] = useState(null);

    const fetchPosts = async () => {
        const res = await api.get('posts');
        setPosts(res,data);
    };
    useEffect(() => {
        fetchPosts();
    },[]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editingId) {
            await api.put('/posts/${editingId}', form);
            setEditingId(null);
        } else {
            await api.post('/posts', form);
        }
        setForm({ title:'', content: ''});
        fetchPosts();
    };

    const handleDelete = async (id) => {
        await api.delete('/posts/${id}');
        fetchPosts();
    };
const handleEdit = (post) => {
        setForm({ title: post.title, content:post.content });
        setEditingId(post._id);
};

return (
    <div style={{ padding: '20px' }}>
        <h1> MERN CRUD Example</h1>

        <form onSubmit={handleSubmit}>
            <input
            placeholder="Title"
            value={form.content}
            onChange={(e) => setForm({...form, content: e.taarget.value})}
            />
            <button type="submit">{editingId ? 'Update' : 'Create'}</button>
             </form>

             <hr />

             {posts.map((post) => (
                <div key={post._id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px'}}>
                    <h3>{post.titele}</h3>
                    <p>{post.content}</p>
                    <button onClick={() => handleEdit(post)}>Edit</button>
                    <button onClick={() => handleDelete(post._id)}>Delete</button>
                </div>
            ))}
        </div>
  );
}