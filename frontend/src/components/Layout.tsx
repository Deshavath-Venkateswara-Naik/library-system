import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout: React.FC = () => {
    const { isAuthenticated, logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="layout-container">
            <aside className="sidebar">
                <div className="sidebar-brand">
                    📚 Library System
                </div>

                <nav style={{ flex: 1 }}>
                    <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        Dashboard
                    </NavLink>
                    <NavLink to="/books" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        Books
                    </NavLink>
                    <NavLink to="/authors" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        Authors
                    </NavLink>
                    <NavLink to="/users" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        Users
                    </NavLink>
                </nav>

                <div className="user-menu">
                    {isAuthenticated ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                Signed in as<br />
                                <strong style={{ color: 'var(--text-primary)' }}>{user?.email}</strong>
                            </div>
                            <button onClick={handleLogout} className="btn btn-secondary" style={{ width: '100%' }}>
                                Logout
                            </button>
                        </div>
                    ) : (
                        <NavLink to="/login" className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>
                            Login
                        </NavLink>
                    )}
                </div>
            </aside>

            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
