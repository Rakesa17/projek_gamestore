import React, { useContext } from 'react';
import { AppContext } from '../App.jsx';
import './shopBagItem.css';

function ShopBagItem({ game, index }) {
  const { bag, setBag, showToast } = useContext(AppContext);

  const handleRemoveFromBag = (targetGame) => {
    setBag(bag.filter((item) => item._id !== targetGame._id));
    showToast(`Removed "${targetGame.title}" from My Bag`, 'info');
  };

  const finalPrice =
    game.price === 0 ? 0 : game.price * (1 - game.discount);

  return (
    <tr className="shopBagItem">
      <th scope="row" className="text-center">
        {index + 1}
      </th>
      <td>
        <div className="bag-thumb">
          <img src={game.img} alt={game.title} className="img-fluid" />
        </div>
      </td>
      <td className="bag-title-cell">
        <span className="bag-game-title">{game.title}</span>
        <span className="bag-game-cat">{game.category}</span>
      </td>
      <td className="text-nowrap text-center">
        {game.price === 0 ? (
          <span className="text-success fw-semibold">Free</span>
        ) : (
          `$${game.price.toFixed(2)}`
        )}
      </td>
      <td className="text-nowrap text-center">
        {game.discount > 0 ? (
          <span className="bag-discount-badge">
            {(game.discount * 100).toFixed(0)}%
          </span>
        ) : (
          <span className="bag-no-discount">0%</span>
        )}
      </td>
      <td className="text-nowrap text-center bag-final-price">
        {game.price === 0 ? (
          <span className="text-success">Free</span>
        ) : (
          `$${finalPrice.toFixed(2)}`
        )}
      </td>
      <td className="text-center">
        <button
          type="button"
          className="removeBagBtn"
          onClick={() => handleRemoveFromBag(game)}
          aria-label={`Remove ${game.title} from bag`}
          title="Remove item"
        >
          <i className="bi bi-trash"></i>
        </button>
      </td>
    </tr>
  );
}

export default ShopBagItem;
