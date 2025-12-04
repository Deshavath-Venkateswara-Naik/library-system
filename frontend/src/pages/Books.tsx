import React, { useEffect, useState } from 'react';
import api from '../api/axios';

interface Book {
    id: string;
    title: string;
    author: { name: string };
    availableCopies: number;
    totalCopies: number;
}

interface User {
    id: string;
    email: string;
}

const Books: React.FC = () => {
    const [books, setBooks] = useState<Book[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [search, setSearch] = useState('');
    const [availableOnly, setAvailableOnly] = useState(false);

    const [selectedBook, setSelectedBook] = useState<string | null>(null);
    const [selectedUser, setSelectedUser] = useState<string>('');

    const fetchBooks = async () => {
        const res = await api.get('/books', {
            params: {
                search,
                available: availableOnly ? 'true' : undefined,
            },
        });
        setBooks(res.data.data);
    };

    const fetchUsers = async () => {
        try {
            const res = await api.get('/users');
            setUsers(res.data);
        } catch (e) {
            console.log("Could not fetch users (likely not admin)");
        }
    };

    useEffect(() => {
        fetchBooks();
        fetchUsers();
    }, [search, availableOnly]);

    const handleBorrow = async () => {
        if (!selectedBook || !selectedUser) return;
        try {
            await api.post('/borrow', { bookId: selectedBook, userId: selectedUser });
            setSelectedBook(null);
            fetchBooks();
            alert('Book borrowed successfully');
        } catch (err) {
            alert('Failed to borrow book');
        }
    };

    const handleReturn = async (bookId: string) => {
        const userId = prompt("Enter User ID to return for:");
        if (!userId) return;

        try {
            await api.post('/return', { bookId, userId });
            fetchBooks();
            alert('Book returned successfully');
        } catch (err) {
            alert('Failed to return book');
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h1>Books</h1>
                <button className="btn btn-primary">Add Book</button>
            </div>

            <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <input
                    className="form-input"
                    style={{ maxWidth: '300px' }}
                    placeholder="Search by title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                    <input
                        type="checkbox"
                        checked={availableOnly}
                        onChange={(e) => setAvailableOnly(e.target.checked)}
                    />
                    Show Available Only
                </label>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Author</th>
                            <th>Availability</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books.map((book) => (
                            <tr key={book.id}>
                                <td style={{ fontWeight: 500 }}>{book.title}</td>
                                <td>{book.author?.name}</td>
                                <td>{book.availableCopies} / {book.totalCopies}</td>
                                <td>
                                    {book.availableCopies > 0 ? (
                                        <span className="badge badge-success">Available</span>
                                    ) : (
                                        <span className="badge badge-warning">Out of Stock</span>
                                    )}
                                </td>
                                <td>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        {book.availableCopies > 0 && (
                                            <button className="btn btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} onClick={() => setSelectedBook(book.id)}>Borrow</button>
                                        )}
                                        <button className="btn btn-secondary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }} onClick={() => handleReturn(book.id)}>Return</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {selectedBook && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2 style={{ marginTop: 0 }}>Borrow Book</h2>
                        <div className="form-group">
                            <label className="form-label">Select User</label>
                            <select className="form-select" value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)}>
                                <option value="">-- Select User --</option>
                                {users.map(u => (
                                    <option key={u.id} value={u.id}>{u.email}</option>
                                ))}
                            </select>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                            <button className="btn btn-secondary" onClick={() => setSelectedBook(null)}>Cancel</button>
                            <button className="btn btn-primary" onClick={handleBorrow}>Confirm Borrow</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Books;
