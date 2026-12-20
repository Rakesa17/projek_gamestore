import React, { useEffect, useState } from 'react';
import filterListData from '../data/filterListData.js';
import GameCard from '../components/GameCard.jsx';
import './categories.css';

function Categories({ games, reference }) {
  const [filters, setFilters] = useState(filterListData);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [text, setText] = useState('');
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!games || games.length === 0) {
      setData([]);
      return;
    }

    const query = text.trim().toLowerCase();
    const filtered = games.filter((game) => {
      const matchCategory =
        selectedCategory === 'All' || game.category === selectedCategory;
      const matchTitle = game.title.toLowerCase().includes(query);
      return matchCategory && matchTitle;
    });

    setData(filtered);
  }, [games, selectedCategory, text]);

  const handleFilterGames = (category) => {
    setFilters((prev) =>
      prev.map((filter) => ({
        ...filter,
        active: filter.name === category,
      }))
    );
    setSelectedCategory(category);
  };

  const handleSearchGames = (e) => {
    setText(e.target.value);
  };

  const handleReset = () => {
    setText('');
    handleFilterGames('All');
  };

  return (
    <section id="categories" className="app-section categories" ref={reference}>
      <div className="row mb-3">
        <div className="col-12 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <h2 className="sectionTitle">Game Categories</h2>
          <span className="results-pill">
            {data.length} {data.length === 1 ? 'Game' : 'Games'} Found
          </span>
        </div>
      </div>

      <div className="row g-3 align-items-center mb-4">
        <div className="col-lg-8 col-md-12">
          <ul className="filters">
            {filters.map((filter) => (
              <li key={filter._id}>
                <button
                  type="button"
                  className={filter.active ? 'active' : undefined}
                  onClick={() => handleFilterGames(filter.name)}
                >
                  {filter.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-lg-4 col-md-12">
          <div className="search">
            <i className="bi bi-search"></i>
            <input
              type="text"
              name="search"
              value={text}
              placeholder="Search Nintendo Switch games..."
              onChange={handleSearchGames}
              aria-label="Search games by title"
            />
            {text && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setText('')}
                aria-label="Clear search"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            )}
          </div>
        </div>
      </div>

      {games && games.length > 0 && data.length > 0 ? (
        <div
          className="row g-4"
          key={`${selectedCategory}-${text.trim().toLowerCase()}`}
        >
          {data.map((game, index) => (
            <GameCard key={game._id} game={game} index={index} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <i className="bi bi-search"></i>
          <h3>No games match your filter</h3>
          <p>
            Try switching to another genre or clearing your search keyword to
            explore the full Nintendo Switch catalog.
          </p>
          <button type="button" className="empty-cta" onClick={handleReset}>
            <i className="bi bi-arrow-counterclockwise"></i> Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}

export default Categories;
