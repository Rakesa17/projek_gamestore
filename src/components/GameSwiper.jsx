import React, { useCallback, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import GameSlide from './GameSlide.jsx';
import './gameSwiper.css';

const SWIPER_MODULES = [Navigation];
const SWIPER_NO_SWIPING_SELECTOR = 'swiper-no-swiping';

function GameSwiper({ games, sectionActive }) {
  const [playingGameId, setPlayingGameId] = useState(null);
  const prevIndexRef = useRef(0);

  const handleToggleTrailer = useCallback((gameId) => {
    setPlayingGameId((prev) => (prev === gameId ? null : gameId));
  }, []);

  const handleCloseTrailer = useCallback(() => {
    setPlayingGameId(null);
  }, []);

  const handleRealIndexChange = useCallback((swiper) => {
    if (swiper.realIndex !== prevIndexRef.current) {
      prevIndexRef.current = swiper.realIndex;
      setPlayingGameId(null);
    }
  }, []);

  if (!games || games.length === 0) return null;

  return (
    <Swiper
      effect="slide"
      grabCursor={true}
      navigation={true}
      loop={games.length > 1}
      slidesPerView={1}
      spaceBetween={24}
      speed={450}
      threshold={8}
      noSwiping={true}
      noSwipingClass={SWIPER_NO_SWIPING_SELECTOR}
      modules={SWIPER_MODULES}
      onSwiper={(swiper) => {
        prevIndexRef.current = swiper.realIndex;
      }}
      onRealIndexChange={handleRealIndexChange}
      className="gameSwiper"
    >
      {games.map((game) => (
        <SwiperSlide key={game._id}>
          {({ isActive }) => (
            <GameSlide
              game={game}
              isPlaying={playingGameId === game._id}
              isActive={isActive}
              onToggleTrailer={handleToggleTrailer}
              onCloseTrailer={handleCloseTrailer}
              sectionActive={sectionActive}
            />
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default GameSwiper;
