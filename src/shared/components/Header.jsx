import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import './Header.css';

const Header = ({ user, onLogout, showLogin = true }) => {
    const { t } = useTranslation();

    return (
        <header className="header">
            <div className="container header-content">
                <Link to="/" className="logo">
                    <h1>{t('app_name')}</h1>
                </Link>

                <nav className="nav">
                    <LanguageSwitcher />

                    {user ? (
                        <div className="user-menu">
                            <span className="user-name">{user.email}</span>
                            <button onClick={onLogout} className="btn btn-outline">
                                {t('logout')}
                            </button>
                        </div>
                    ) : showLogin && (
                        <div className="auth-buttons">
                            <Link to="/employee/login" className="btn btn-primary">
                                {t('employee_login')}
                            </Link>
                            <Link to="/partner/login" className="btn btn-outline">
                                {t('partner_login')}
                            </Link>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
