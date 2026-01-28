import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { offersService } from '../../shared/services/offers.service';
import Header from '../../shared/components/Header';
import LoadingSpinner from '../../shared/components/LoadingSpinner';
import './OffersPage.css';

const OffersPage = ({ user, onLogout }) => {
    const { t, i18n } = useTranslation();
    const [offers, setOffers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    useEffect(() => {
        loadOffers();
    }, []);

    const loadOffers = async () => {
        try {
            const data = await offersService.getApprovedOffers();
            setOffers(data);
        } catch (error) {
            console.error('Error loading offers:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredOffers = offers.filter(offer => {
        const matchesSearch = searchTerm === '' ||
            offer.title_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
            offer.title_ar.includes(searchTerm) ||
            offer.description_en.toLowerCase().includes(searchTerm.toLowerCase()) ||
            offer.description_ar.includes(searchTerm);

        const matchesCategory = selectedCategory === 'all' || offer.category_id === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (loading) {
        return <LoadingSpinner text={t('loading')} />;
    }

    return (
        <div className="offers-page">
            <Header user={user} onLogout={onLogout} showLogin={false} />

            <main className="offers-content">
                <div className="container">
                    <div className="page-header">
                        <h1>{t('offers')}</h1>
                        <p className="page-subtitle">Discover exclusive deals just for you</p>
                    </div>

                    <div className="filters-section">
                        <div className="search-box">
                            <input
                                type="text"
                                className="input search-input"
                                placeholder={t('search')}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    {filteredOffers.length === 0 ? (
                        <div className="no-offers">
                            <p>{t('no_offers_found')}</p>
                        </div>
                    ) : (
                        <div className="offers-grid">
                            {filteredOffers.map(offer => (
                                <Link
                                    key={offer.id}
                                    to={`/employee/offers/${offer.id}`}
                                    className="offer-card"
                                >
                                    <div className="offer-image">
                                        {offer.images && offer.images.length > 0 ? (
                                            <img src={offer.images[0].image_url} alt={i18n.language === 'ar' ? offer.title_ar : offer.title_en} />
                                        ) : (
                                            <div className="offer-image-placeholder">
                                                <span>🎁</span>
                                            </div>
                                        )}
                                        <div className="offer-discount-badge">
                                            {offer.discount_rate}
                                        </div>
                                    </div>

                                    <div className="offer-content">
                                        <h3 className="offer-title">
                                            {i18n.language === 'ar' ? offer.title_ar : offer.title_en}
                                        </h3>
                                        <p className="offer-description">
                                            {i18n.language === 'ar' ? offer.description_ar : offer.description_en}
                                        </p>
                                        <div className="offer-meta">
                                            <span className="offer-partner">
                                                {offer.partner?.company_name}
                                            </span>
                                            <span className="offer-validity">
                                                {t('valid_until')}: {new Date(offer.valid_to).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default OffersPage;
