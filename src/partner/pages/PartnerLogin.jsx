import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../../shared/components/Header';

const PartnerLogin = () => {
    return (
        <div>
            <Header showLogin={false} />
            <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                <h1>Partner Portal</h1>
                <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                    Partner portal coming soon...
                </p>
                <Link to="/" className="btn btn-primary">
                    Back to Home
                </Link>
            </div>
        </div>
    );
};

export default PartnerLogin;
