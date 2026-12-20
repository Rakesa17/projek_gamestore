import React, { useContext } from 'react';
import { AppContext } from '../App.jsx';
import './header.css';

function Header({ toggleActive, sectionActive }) {
  const { library, bag } = useContext(AppContext);

  return (
    <header className="app-header">
      <button
        type="button"
        className="menu"
        onClick={toggleActive}
        aria-label="Toggle navigation menu"
      >
        <i className="bi bi-sliders"></i>
      </button>

      <div className="userItems">
        <button
          type="button"
          className="icon"
          onClick={() => sectionActive('library')}
          aria-label={`Open My Library (${library.length} items)`}
          title="My Library"
        >
          <i className="bi bi-heart-fill"></i>
          <span className="like">{library.length}</span>
        </button>

        <button
          type="button"
          className="icon"
          onClick={() => sectionActive('bag')}
          aria-label={`Open My Bag (${bag.length} items)`}
          title="My Bag"
        >
          <i className="bi bi-bag-fill"></i>
          <span className="bag">{bag.length}</span>
        </button>

        <div className="avatar">
          <button
            type="button"
            className="avatar-btn"
            onClick={() => sectionActive('library')}
            aria-label="View profile and library"
          >
            <img src="/assets/user-avatar.svg" alt="Rakesa user avatar" />
          </button>
          <div className="user">
            <span>Rakesa</span>
            <a
              href="#library"
              onClick={(e) => {
                e.preventDefault();
                sectionActive('library');
              }}
            >
              View Profile
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
