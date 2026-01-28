import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { offersService } from '../../shared/services/offers.service';
import Header from '../../shared/components/Header';
import LoadingSpinner from '../../shared/components/LoadingSpinner';
import './OfferDetailsPage.css';

const OfferDetailsPage = ({ user, onLogout }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const [offer, setOffer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        loadOffer();
    }, [id]);

    const loadOffer = async () => {
        try {
            const data = await offersService.getOfferById(id);
            setOffer(data);
        } catch (error) {
            console.error('Error loading offer:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: i18n.language === 'ar' ? offer.title_ar : offer.title_en,
                    text: i18n.language === 'ar' ? offer.description_ar : offer.description_en,
                    url: window.location.href,
                });
            } catch (error) {
                console.error('Error sharing:', error);
            }
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard!');
        }
    };

    if (loading) {
        return <LoadingSpinner text={t('loading')} />;
    }

    if (!offer) {
        return (
            <div>
                <Header user={user} onLogout={onLogout} showLogin={false} />
                <div className="container" style={{ padding: '2rem', textAlign: 'center' }}>
                    <p>Offer not found</p>
                    <button onClick={() => navigate('/employee/offers')} className="btn btn-primary">
                        Back to Offers
                    </button>
                </div>
            </div>
        );
    }

    const images = offer.images || [];
    const hasImages = images.length > 0;

    return (
        <div className="offer-details-page">
            <Header user={user} onLogout={onLogout} showLogin={false} />

            <main className="offer-details-content">
                <div className="container">
                    <button onClick={() => navigate('/employee/offers')} className="back-button">
                        ← {t('offers')}
                    </button>

                    <div className="offer-details-card">
                        <div className="offer-images-section">
                            {hasImages ? (
                                <>
                                    <div className="main-image">
                                        <img src={images[currentImageIndex].image_url} alt="Offer" />
                                    </div>
                                    {images.length > 1 && (
                                        <div className="image-thumbnails">
                                            {images.map((img, index) => (
                                                <button
                                                    key={img.id}
                                                    className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                                                    onClick={() => setCurrentImageIndex(index)}
                                                >
                                                    <img src={img.image_url} alt={`Thumbnail ${index + 1}`} />
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="no-image-placeholder">
                                    <span>🎁</span>
                                </div>
                            )}
                        </div>

                        <div className="offer-info-section">
                            <div className="offer-header">
                                <div>
                                    <h1>{i18n.language === 'ar' ? offer.title_ar : offer.title_en}</h1>
                                    <p className="partner-name">{offer.partner?.company_name}</p>
                                </div>
                                <div className="discount-badge-large">
                                    {offer.discount_rate}
                                </div>
                            </div>

                            <div className="offer-description">
                                <p>{i18n.language === 'ar' ? offer.description_ar : offer.description_en}</p>
                            </div>

                            <div className="offer-details-grid">
                                <div className="detail-item">
                                    <span className="detail-label">{t('valid_until')}:</span>
                                    <span className="detail-value">
                                        {new Date(offer.valid_to).toLocaleDateString()}
                                    </span>
                                </div>

                                <div className="detail-item">
                                    <span className="detail-label">{t('category')}:</span>
                                    <span className="detail-value">
                                        {i18n.language === 'ar' ? offer.category?.name_ar : offer.category?.name_en}
                                    </span>
                                </div>

                                {offer.emirate && offer.emirate.length > 0 && (
                                    <div className="detail-item">
                                        <span className="detail-label">{t('emirate')}:</span>
                                        <span className="detail-value">
                                            {offer.emirate.join(', ')}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="offer-actions">
                                <button className="btn btn-primary btn-lg btn-block">
                                    {t('redeem')}
                                </button>
                                <div className="secondary-actions">
                                    <button className="btn btn-outline" onClick={handleShare}>
                                        {t('share')}
                                    </button>
                                    <button className="btn btn-outline">
                                        {t('favorite')}
                                    </button>
                                </div>
                            </div>

                            {offer.partner && (
                                <div className="partner-info">
                                    <h3>Partner Information</h3>
                                    <div className="partner-details">
                                        <p><strong>Contact:</strong> {offer.partner.contact_name}</p>
                                        <p><strong>Email:</strong> {offer.partner.email}</p>
                                        {offer.partner.phone && (
                                            <p><strong>Phone:</strong> {offer.partner.phone}</p>
                                        )}
                                        {offer.partner.website && (
                                            <p>
                                                <strong>Website:</strong>{' '}
                                                <a href={offer.partner.website} target="_blank" rel="noopener noreferrer">
                                                    {offer.partner.website}
                                                </a>
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default OfferDetailsPage;
