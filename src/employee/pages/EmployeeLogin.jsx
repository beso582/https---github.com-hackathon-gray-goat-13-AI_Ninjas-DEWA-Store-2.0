import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { authService } from '../../shared/services/auth.service';
import Header from '../../shared/components/Header';
import LoadingSpinner from '../../shared/components/LoadingSpinner';
import './EmployeeLogin.css';

const EmployeeLogin = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const { user } = await authService.signIn(formData.email, formData.password);

            // Get user profile to check role
            const profile = await authService.getUserProfile(user.id);

            if (profile.role !== 'employee') {
                setError('This login is for employees only');
                await authService.signOut();
                setLoading(false);
                return;
            }

            // Navigate to offers page
            navigate('/employee/offers');
        } catch (err) {
            console.error('Login error:', err);
            setError(err.message || 'Invalid email or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <Header showLogin={false} />

            <main className="login-content">
                <div className="container">
                    <div className="login-card animate-slideUp">
                        <h2>{t('employee_login')}</h2>
                        <p className="login-subtitle">Access your exclusive offers</p>

                        {error && (
                            <div className="error-message">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="login-form">
                            <div className="form-group">
                                <label htmlFor="email">{t('email')}</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    className="input"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    autoComplete="email"
                                    placeholder="your.email@dewa.gov.ae"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">{t('password')}</label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    className="input"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    autoComplete="current-password"
                                    placeholder="••••••••"
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary btn-block"
                                disabled={loading}
                            >
                                {loading ? <LoadingSpinner size="sm" /> : t('login')}
                            </button>

                            <div className="login-footer">
                                <a href="#" className="forgot-password">{t('forgot_password')}</a>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default EmployeeLogin;
