import React, { memo, useContext, useState } from 'react';
import { AppContext } from '../App.jsx';
import GameRating from './GameRating.jsx';
import './gameCard.css';

function GameCard({ game, index = 0 }) {
  const { library, setLibrary, bag, setBag, showToast } = useContext(AppContext);
  const [likePop, setLikePop] = useState(false);
  const [bagPop, setBagPop] = useState(false);

  const isInLibrary = library.some((item) => item._id === game._id);
  const isInBag = bag.some((item) => item._id === game._id);

  const triggerPop = (setter) => {
    setter(false);
    requestAnimationFrame(() => setter(true));
  };

  const handleToggleLibrary = (targetGame) => {
    triggerPop(setLikePop);
    if (isInLibrary) {
      setLibrary(library.filter((item) => item._id !== targetGame._id));
      showToast(`Removed "${targetGame.title}" from My Library`, 'info');
    } else {
      setLibrary([...library, targetGame]);
      showToast(`Saved "${targetGame.title}" to My Library`, 'success');
    }
  };

  const handleAddToBag = (targetGame) => {
    triggerPop(setBagPop);
    if (isInBag) {
      showToast(`"${targetGame.title}" is already in My Bag`, 'warning');
      return;
    }
    setBag([...bag, targetGame]);
    showToast(`Added "${targetGame.title}" to My Bag`, 'success');
  };

  const finalPrice =
    game.price === 0 ? 0 : (1 - game.discount) * game.price;

  return (
    <div
      className="col-xl-3 col-lg-4 col-md-6 col-sm-6 col-12 d-flex gameCard-col"
      style={{ animationDelay: `${Math.min(index * 45, 280)}ms` }}
    >
      <div className="gameCard w-100">
        <div className="gameCard-img-wrap">
          <img
            src={game.img}
            alt={game.title}
            className="img-fluid"
            loading="lazy"
          />
          <button
            type="button"
            className={`like ${isInLibrary ? 'active' : ''} ${likePop ? 'is-pop' : ''}`}
            onAnimationEnd={() => setLikePop(false)}
            onClick={() => handleToggleLibrary(game)}
            aria-label={
              isInLibrary
                ? `Remove ${game.title} from My Library`
                : `Add ${game.title} to My Library`
            }
            title={isInLibrary ? 'Remove from Library' : 'Add to Library'}
          >
            <i className={`bi ${isInLibrary ? 'bi-heart-fill' : 'bi-heart'}`}></i>
          </button>
        </div>

        <div className="gameCard-body">
          <div className="gameFeature">
            <span className="gameType">{game.level}</span>
            <GameRating rating={game.rating} />
          </div>

          <h4 className="gameTitle" title={game.title}>
            {game.title}
          </h4>

          <div className="gamePrice">
            {game.price === 0 ? (
              <span className="freePrice">Free</span>
            ) : (
              <>
                {game.discount !== 0 && (
                  <div className="price-discount-row">
                    <span className="discount">
                      -{(game.discount * 100).toFixed(0)}%
                    </span>
                    <span className="prevPrice">${game.price.toFixed(2)}</span>
                  </div>
                )}
                <span className="currentPrice">${finalPrice.toFixed(2)}</span>
              </>
            )}
          </div>
        </div>

        <button
          type="button"
          className={`addBag ${isInBag ? 'in-bag' : ''} ${bagPop ? 'is-pop' : ''}`}
          onAnimationEnd={() => setBagPop(false)}
          onClick={() => handleAddToBag(game)}
          aria-label={
            isInBag
              ? `${game.title} is already in My Bag`
              : `Add ${game.title} to My Bag`
          }
          title={isInBag ? 'Already in My Bag' : 'Add to My Bag'}
        >
          <i className={`bi ${isInBag ? 'bi-bag-check-fill' : 'bi-bag-plus-fill'}`}></i>
        </button>
      </div>
    </div>
  );
}

export default memo(GameCard);
