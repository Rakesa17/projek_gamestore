import React, { useContext } from 'react';
import { AppContext } from '../App.jsx';

export function extractYouTubeVideoId(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';

  let videoId = '';

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      videoId = parsed.pathname.split('/').filter(Boolean)[0] || '';
    } else if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v') || '';
      } else if (parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.replace('/embed/', '').split('/')[0] || '';
      } else if (parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.replace('/shorts/', '').split('/')[0] || '';
      }
    }
  } catch {
    const match = trimmed.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{6,})/
    );
    videoId = match ? match[1] : '';
  }

  return videoId.replace(/[^a-zA-Z0-9_-]/g, '');
}

export function getYouTubeEmbedUrl(url) {
  const videoId = extractYouTubeVideoId(url);
  if (!videoId) return '';
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
}

export function getYouTubeWatchUrl(url) {
  const videoId = extractYouTubeVideoId(url);
  if (!videoId) return '';
  return `https://www.youtube.com/watch?v=${videoId}`;
}

function GameSlide({
  game,
  isPlaying,
  isActive,
  onToggleTrailer,
  onCloseTrailer,
  sectionActive,
}) {
  const { bag, setBag, showToast } = useContext(AppContext);
  const showTrailer = Boolean(isPlaying && isActive);
  const embedUrl = showTrailer ? getYouTubeEmbedUrl(game.trailer) : '';
  const watchUrl = showTrailer ? getYouTubeWatchUrl(game.trailer) : '';

  const handleOrderNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const exists = bag.some((item) => item._id === game._id);
    if (!exists) {
      setBag([...bag, game]);
      showToast(`Added "${game.title}" to My Bag`, 'success');
    } else {
      showToast(`"${game.title}" is already in My Bag`, 'info');
    }
    if (sectionActive) {
      sectionActive('bag');
    }
  };

  const handleToggleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleTrailer(game._id);
  };

  const handleCloseClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onCloseTrailer();
  };

  return (
    <div className={`gameSlider ${showTrailer ? 'trailer-open' : ''}`}>
      <img src={game.img} alt={game.title} className="gameSlider-img" />

      {showTrailer && (
        <div
          className="video active swiper-no-swiping"
          role="region"
          aria-label={`${game.title} trailer`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="video-close-fab swiper-no-swiping"
            onClick={handleCloseClick}
            aria-label="Close trailer"
            title="Close trailer"
          >
            <i className="bi bi-x-lg"></i>
          </button>

          {embedUrl ? (
            <>
              <div className="video-loading-placeholder" aria-hidden="true">
                <i className="bi bi-play-btn"></i>
                <span>Memuat trailer...</span>
              </div>
              <iframe
                src={embedUrl}
                title={`${game.title} Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>
              {watchUrl && (
                <a
                  href={watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-fallback-link swiper-no-swiping"
                  onClick={(e) => e.stopPropagation()}
                >
                  <i className="bi bi-youtube"></i> Buka di YouTube
                </a>
              )}
            </>
          ) : (
            <div className="trailer-fallback">
              <div className="trailer-fallback-overlay">
                <div className="trailer-fallback-icon">
                  <i className="bi bi-film"></i>
                </div>
                <span className="trailer-fallback-badge">Trailer Preview</span>
                <h4>{game.title}</h4>
                <p>Trailer belum tersedia</p>
                <button
                  type="button"
                  className="trailer-close-btn swiper-no-swiping"
                  onClick={handleCloseClick}
                >
                  <i className="bi bi-x-circle"></i> Tutup
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="content">
        <span className="slide-category">{game.category}</span>
        <h2>{game.title}</h2>
        <p>{game.description}</p>
        <div className="buttons">
          <button
            type="button"
            className="orderBtn swiper-no-swiping"
            onClick={handleOrderNow}
          >
            <i className="bi bi-bag-check-fill"></i> Order Now
          </button>
          <button
            type="button"
            className={`playBtn swiper-no-swiping ${showTrailer ? 'active' : ''}`}
            onClick={handleToggleClick}
            aria-label={showTrailer ? 'Pause trailer' : 'Play trailer'}
            title={showTrailer ? 'Pause Trailer' : 'Play Trailer'}
          >
            <span className="pause">
              <i className="bi bi-pause-fill"></i>
            </span>
            <span className="play">
              <i className="bi bi-play-fill"></i>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default GameSlide;
