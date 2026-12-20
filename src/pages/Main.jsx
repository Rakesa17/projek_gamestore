import React, { useContext, useEffect, useRef, useState } from 'react';
import { AppContext } from '../App.jsx';
import './main.css';
import SideMenu from '../components/SideMenu.jsx';
import Header from '../components/Header.jsx';
import navListData from '../data/navListData.js';
import Home from './Home.jsx';
import Categories from './Categories.jsx';
import MyLibrary from './MyLibrary.jsx';
import Bag from './Bag.jsx';

function Main() {
  const { setLibrary, setBag } = useContext(AppContext);
  const [active, setActive] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [navData, setNavData] = useState(navListData);

  const homeRef = useRef(null);
  const categoriesRef = useRef(null);
  const libraryRef = useRef(null);
  const bagRef = useRef(null);
  const sectionsContainerRef = useRef(null);

  const sections = [
    { name: 'home', ref: homeRef },
    { name: 'categories', ref: categoriesRef },
    { name: 'library', ref: libraryRef },
    { name: 'bag', ref: bagRef },
  ];

  const handleToggleActive = () => {
    if (window.innerWidth <= 991) {
      setMobileMenuOpen((prev) => !prev);
    } else {
      setActive((prev) => !prev);
    }
  };

  const handleSectionActive = (target) => {
    setNavData((prev) =>
      prev.map((nav) => ({
        ...nav,
        active: nav.target === target,
      }))
    );

    sections.forEach((section) => {
      if (!section.ref.current) return;
      section.ref.current.classList.remove('active');
      if (section.ref.current.id === target) {
        section.ref.current.classList.add('active');
      }
    });

    if (window.innerWidth <= 991) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (sectionsContainerRef.current) {
      sectionsContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }

    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 991) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch('/api/gameData.json');
        if (!res.ok) {
          throw new Error(`Failed to load catalog (${res.status})`);
        }
        const data = await res.json();
        const catalog = Array.isArray(data) ? data : [];
        setGames(catalog);

        // Sync persisted library & bag items with latest catalog by _id
        const catalogMap = new Map(catalog.map((game) => [game._id, game]));
        const syncWithCatalog = (prevList) => {
          const seen = new Set();
          const synced = [];
          prevList.forEach((item) => {
            if (!item || seen.has(item._id)) return;
            const latest = catalogMap.get(item._id);
            if (latest) {
              seen.add(latest._id);
              synced.push(latest);
            }
          });
          return synced;
        };
        setLibrary(syncWithCatalog);
        setBag(syncWithCatalog);
      } catch (err) {
        setError(err.message || 'Failed to load game data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [setLibrary, setBag]);

  return (
    <main className="app-main">
      {mobileMenuOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <SideMenu
        active={active}
        mobileOpen={mobileMenuOpen}
        navData={navData}
        sectionActive={handleSectionActive}
        closeMobile={() => setMobileMenuOpen(false)}
      />

      <div className={`banner ${active ? 'active' : ''}`}>
        <div className="sections-scroll" ref={sectionsContainerRef}>
          <Header
            toggleActive={handleToggleActive}
            sectionActive={handleSectionActive}
          />

          <div className="container-fluid sections-inner">
            {error && (
              <div className="catalog-alert" role="alert">
                <i className="bi bi-exclamation-triangle-fill"></i>
                <span>{error}</span>
              </div>
            )}

            {loading ? (
              <div className="catalog-loading">
                <div className="spinner-border text-info" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p>Loading Nintendo Switch catalog...</p>
              </div>
            ) : (
              <>
                <Home
                  games={games}
                  reference={homeRef}
                  sectionActive={handleSectionActive}
                />
                <Categories games={games} reference={categoriesRef} />
                <MyLibrary
                  reference={libraryRef}
                  sectionActive={handleSectionActive}
                />
                <Bag reference={bagRef} sectionActive={handleSectionActive} />
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Main;
