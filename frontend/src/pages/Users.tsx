import React, { useEffect, useState } from 'react';
import api from '../api/axios';

interface User {
    id: string;
    email: string;
    role: string;
    borrowRecords?: any[];
}

const Users: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await api.get('/users');
                setUsers(res.data);
            } catch (err) {
                console.error('Failed to fetch users');
            }
        };
        fetchUsers();
    }, []);

    return (
        <div>
            <h1>Users</h1>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Email</th>
                            <th>Role</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>{user.id}</td>
                                <td style={{ fontWeight: 500 }}>{user.email}</td>
                                <td>
                                    <span className={`badge ${user.role === 'ADMIN' ? 'badge-warning' : 'badge-success'}`}>
                                        {user.role}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Users;
