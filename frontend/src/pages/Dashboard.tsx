import React, { useEffect, useState } from 'react';
import api from '../api/axios';

const Dashboard: React.FC = () => {
    const [stats, setStats] = useState({ books: 0, authors: 0, users: 0 });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [booksRes, authorsRes, usersRes] = await Promise.all([
                    api.get('/books?limit=1'),
                    api.get('/authors'),
                    api.get('/users'),
                ]);
                setStats({
                    books: booksRes.data.meta.total,
                    authors: authorsRes.data.length,
                    users: usersRes.data.length,
                });
            } catch (error) {
                console.error('Failed to fetch stats', error);
            }
        };
        fetchStats();
    }, []);

    return (
        <div>
            <h1>Dashboard</h1>
            <div className="dashboard-grid">
                <div className="stat-card">
                    <div className="stat-label">Total Books</div>
                    <div className="stat-value">{stats.books}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Registered Authors</div>
                    <div className="stat-value">{stats.authors}</div>
                </div>
                <div className="stat-card">
                    <div className="stat-label">Active Users</div>
                    <div className="stat-value">{stats.users}</div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
