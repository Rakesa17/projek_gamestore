import React from 'react';
import GameSwiper from '../components/GameSwiper.jsx';
import GameCard from '../components/GameCard.jsx';
import './home.css';

function Home({ games, reference, sectionActive }) {
  return (
    <section id="home" className="app-section home active" ref={reference}>
      <div className="row">
        <div className="col-12">
          <GameSwiper games={games} sectionActive={sectionActive} />
        </div>
      </div>

      <div className="row mt-4 mb-3 align-items-center g-2">
        <div className="col-sm-7 col-12">
          <h2 className="sectionTitle">Games on promotion</h2>
        </div>
        <div className="col-sm-5 col-12 d-flex justify-content-sm-end justify-content-start">
          <a
            href="#categories"
            className="viewMore"
            onClick={(e) => {
              e.preventDefault();
              sectionActive('categories');
            }}
          >
            View More Games <i className="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>

      <div className="row g-4">
        {games &&
          games.slice(0, 4).map((game, index) => (
            <GameCard key={game._id} game={game} index={index} />
          ))}
      </div>
    </section>
  );
}

export default Home;
