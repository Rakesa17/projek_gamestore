import React, { useContext } from 'react';
import { AppContext } from '../App.jsx';

function GameSlide({ game, active, toggleVideo, sectionActive }) {
  const { bag, setBag, showToast } = useContext(AppContext);

  const handleOrderNow = () => {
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

  return (
    <div className="gameSlider">
      <img src={game.img} alt={game.title} className="gameSlider-img" />

      <div className={`video ${active ? 'active' : ''}`}>
        {game.trailer ? (
          <iframe
            width="100%"
            height="100%"
            src={active ? game.trailer : ''}
            title={game.title}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : (
          <div className="trailer-fallback">
            <img
              src={game.img}
              alt=""
              className="trailer-fallback-bg"
              aria-hidden="true"
            />
            <div className="trailer-fallback-overlay">
              <div className="trailer-fallback-icon">
                <i className="bi bi-film"></i>
              </div>
              <span className="trailer-fallback-badge">Trailer Preview</span>
              <h4>{game.title}</h4>
              <p>
                Official video embed coming soon. Add a YouTube embed URL in{' '}
                <code>public/api/gameData.json</code> to play it here.
              </p>
              <button
                type="button"
                className="trailer-close-btn"
                onClick={toggleVideo}
              >
                <i className="bi bi-x-circle"></i> Close Preview
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="content">
        <span className="slide-category">{game.category}</span>
        <h2>{game.title}</h2>
        <p>{game.description}</p>
        <div className="buttons">
          <button
            type="button"
            className="orderBtn"
            onClick={handleOrderNow}
          >
            <i className="bi bi-bag-check-fill"></i> Order Now
          </button>
          <button
            type="button"
            className={`playBtn ${active ? 'active' : ''}`}
            onClick={toggleVideo}
            aria-label={active ? 'Pause trailer preview' : 'Play trailer preview'}
            title={active ? 'Close Trailer Preview' : 'Preview Trailer'}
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
