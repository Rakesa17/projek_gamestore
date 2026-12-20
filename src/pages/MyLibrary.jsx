import React, { useContext } from 'react';
import { AppContext } from '../App.jsx';
import GameCard from '../components/GameCard.jsx';
import './myLibrary.css';

function MyLibrary({ reference, sectionActive }) {
  const { library } = useContext(AppContext);

  return (
    <section id="library" className="app-section library" ref={reference}>
      <div className="row mb-3">
        <div className="col-12 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <h2 className="sectionTitle">My Library</h2>
          <span className="library-count">
            {library.length} {library.length === 1 ? 'Saved Game' : 'Saved Games'}
          </span>
        </div>
      </div>

      {library.length === 0 ? (
        <div className="empty-state">
          <i className="bi bi-heart"></i>
          <h3>Your library is empty</h3>
          <p>
            Save your favorite Nintendo Switch games by tapping the heart icon
            on any game card.
          </p>
          <button
            type="button"
            className="empty-cta"
            onClick={() => sectionActive('categories')}
          >
            <i className="bi bi-grid-fill"></i> Explore Categories
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {library.map((game, index) => (
            <GameCard key={game._id} game={game} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}

export default MyLibrary;
