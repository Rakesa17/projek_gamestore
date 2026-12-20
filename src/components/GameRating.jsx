import React, { useMemo } from 'react';
import './gameRating.css';

function GameRating({ rating }) {
  const stars = useMemo(() => {
    const safeRating = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
    return Array.from({ length: safeRating }, (_, i) => i + 1);
  }, [rating]);

  return (
    <div className="gameRating" aria-label={`Rated ${stars.length} out of 5 stars`}>
      {stars.map((star) => (
        <i key={star} className="bi bi-star-fill"></i>
      ))}
    </div>
  );
}

export default GameRating;
