import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../../shared/components/Header';

const AdminLogin = () => {
    return (
        <div>
            <Header showLogin={false} />
            <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                <h1>Admin Portal</h1>
                <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                    Admin portal coming soon...
                </p>
                <Link to="/" className="btn btn-primary">
                    Back to Home
                </Link>
            </div>
        </div>
    );
};

export default AdminLogin;
