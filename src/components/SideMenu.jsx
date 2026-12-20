import React from 'react';
import './sideMenu.css';
import NavListItem from './NavListItem.jsx';

function SideMenu({ active, mobileOpen, navData, sectionActive, closeMobile }) {
  return (
    <aside
      className={`sideMenu ${active ? 'active' : ''} ${
        mobileOpen ? 'mobile-open' : ''
      }`}
      aria-label="Primary Sidebar Navigation"
    >
      <div className="sideMenu-top">
        <a
          href="#home"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            sectionActive('home');
          }}
        >
          <i className="bi bi-controller"></i>
          <span className="brand">RKSA Play</span>
        </a>
        <button
          type="button"
          className="mobile-close-btn"
          onClick={closeMobile}
          aria-label="Close navigation menu"
        >
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

      <ul className="nav-menu">
        {navData.map((item) => (
          <NavListItem
            key={item._id}
            item={item}
            navOnClick={sectionActive}
          />
        ))}
      </ul>

      <ul className="social">
        <li>
          <a
            href="#facebook"
            aria-label="Facebook"
            onClick={(e) => e.preventDefault()}
          >
            <i className="bi bi-meta"></i>
          </a>
        </li>
        <li>
          <a
            href="#twitter"
            aria-label="Twitter X"
            onClick={(e) => e.preventDefault()}
          >
            <i className="bi bi-twitter-x"></i>
          </a>
        </li>
        <li>
          <a
            href="#youtube"
            aria-label="YouTube"
            onClick={(e) => e.preventDefault()}
          >
            <i className="bi bi-youtube"></i>
          </a>
        </li>
        <li>
          <a
            href="#share"
            className="share"
            aria-label="Share RakesaPlay"
            onClick={(e) => {
              e.preventDefault();
              if (navigator.share) {
                navigator
                  .share({
                    title: 'RakesaPlay',
                    text: 'Check out RakesaPlay Nintendo Switch Game Store!',
                    url: window.location.href,
                  })
                  .catch(() => {});
              }
            }}
          >
            <i className="bi bi-share"></i>
          </a>
        </li>
      </ul>
    </aside>
  );
}

export default SideMenu;
