import React, { useEffect, useState } from 'react';
import api from '../api/axios';

interface Author {
    id: string;
    name: string;
    bio?: string;
}

const Authors: React.FC = () => {
    const [authors, setAuthors] = useState<Author[]>([]);
    const [newAuthor, setNewAuthor] = useState({ name: '', bio: '' });

    const fetchAuthors = async () => {
        const res = await api.get('/authors');
        setAuthors(res.data);
    };

    useEffect(() => {
        fetchAuthors();
    }, []);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        await api.post('/authors', newAuthor);
        setNewAuthor({ name: '', bio: '' });
        fetchAuthors();
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure?')) {
            await api.delete(`/authors/${id}`);
            fetchAuthors();
        }
    };

    return (
        <div>
            <h1>Authors</h1>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginTop: 0 }}>Add New Author</h3>
                <form onSubmit={handleCreate} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                    <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                        <label className="form-label">Name</label>
                        <input
                            className="form-input"
                            placeholder="Author Name"
                            value={newAuthor.name}
                            onChange={(e) => setNewAuthor({ ...newAuthor, name: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group" style={{ flex: 2, marginBottom: 0 }}>
                        <label className="form-label">Bio</label>
                        <input
                            className="form-input"
                            placeholder="Short biography..."
                            value={newAuthor.bio}
                            onChange={(e) => setNewAuthor({ ...newAuthor, bio: e.target.value })}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">Add Author</button>
                </form>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Bio</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {authors.map((author) => (
                            <tr key={author.id}>
                                <td style={{ fontWeight: 500 }}>{author.name}</td>
                                <td style={{ color: 'var(--text-secondary)' }}>{author.bio || '-'}</td>
                                <td>
                                    <button className="btn btn-danger" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} onClick={() => handleDelete(author.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Authors;
