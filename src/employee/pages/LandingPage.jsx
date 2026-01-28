import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from '../../shared/components/Header';
import './LandingPage.css';

const LandingPage = ({ user }) => {
    const { t } = useTranslation();

    return (
        <div className="landing-page">
            <Header user={user} showLogin={true} />

            <main className="landing-content">
                <div className="container">
                    <div className="hero-section animate-fadeIn">
                        <h1 className="hero-title">{t('welcome')}</h1>
                        <p className="hero-subtitle">
                            Exclusive offers and discounts for DEWA employees
                        </p>

                        <div className="hero-actions">
                            <Link to="/employee/login" className="btn btn-primary btn-lg">
                                {t('employee_login')}
                            </Link>
                            <Link to="/partner/login" className="btn btn-outline btn-lg">
                                {t('partner_login')}
                            </Link>
                        </div>
                    </div>

                    <div className="features-section">
                        <div className="feature-card">
                            <div className="feature-icon">🎁</div>
                            <h3>Exclusive Offers</h3>
                            <p>Access special discounts from top partners across the UAE</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">📍</div>
                            <h3>Nearby Deals</h3>
                            <p>Find offers near your location with our smart search</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">⏰</div>
                            <h3>Time-Limited</h3>
                            <p>Don't miss out on expiring offers and flash deals</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">📱</div>
                            <h3>Easy Redemption</h3>
                            <p>Redeem offers instantly with your digital QR card</p>
                        </div>
                    </div>

                    <div className="info-section">
                        <h2>How It Works</h2>
                        <div className="steps">
                            <div className="step">
                                <div className="step-number">1</div>
                                <h4>Login</h4>
                                <p>Access your employee account</p>
                            </div>
                            <div className="step">
                                <div className="step-number">2</div>
                                <h4>Browse</h4>
                                <p>Explore exclusive offers</p>
                            </div>
                            <div className="step">
                                <div className="step-number">3</div>
                                <h4>Redeem</h4>
                                <p>Show your QR code at partner locations</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="landing-footer">
                <div className="container">
                    <p>&copy; 2026 DEWA Store. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
