import React, { useState, useEffect } from 'react';
import { reviewsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Reviews.css';

const ReviewList = ({ spotId, refreshTrigger }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchReviews();
  }, [spotId, refreshTrigger]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await reviewsAPI.getReviewsBySpot(spotId);
      setReviews(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load reviews');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await reviewsAPI.deleteReview(reviewId);
        setReviews(reviews.filter((r) => r.id !== reviewId));
      } catch (err) {
        alert('Failed to delete review');
      }
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= rating ? 'filled' : ''}>
            ★
          </span>
        ))}
      </div>
    );
  };

  const calculateAverageRating = () => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  if (loading) {
    return <div className="reviews-loading">Loading reviews...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="review-list">
      {reviews.length > 0 ? (
        <>
          <div className="reviews-summary">
            <h3>Reviews ({reviews.length})</h3>
            <div className="average-rating">
              {renderStars(Math.round(calculateAverageRating()))}
              <span className="rating-number">{calculateAverageRating()}</span>
            </div>
          </div>
          <div className="reviews-container">
            {reviews.map((review) => (
              <div key={review.id} className="review-item">
                <div className="review-header">
                  <div className="review-user-info">
                    <span className="review-user">
                      {review.user_name || 'Anonymous'}
                    </span>
                    {renderStars(review.rating)}
                  </div>
                  {user && user.id === review.user_id && (
                    <button
                      className="btn-delete-review"
                      onClick={() => handleDelete(review.id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
                <p className="review-comment">{review.comment}</p>
                <span className="review-date">
                  {new Date(review.created_at).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="no-reviews">No reviews yet. Be the first to review!</p>
      )}
    </div>
  );
};

export default ReviewList;
