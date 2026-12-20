import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import { EffectCoverflow, Navigation, Autoplay } from 'swiper/modules';
import GameSlide from './GameSlide.jsx';
import './gameSwiper.css';

function GameSwiper({ games, sectionActive }) {
  const [active, setActive] = useState(false);

  const handleToggleVideo = () => {
    setActive((prev) => !prev);
  };

  if (!games || games.length === 0) return null;

  return (
    <Swiper
      effect="coverflow"
      grabCursor={true}
      navigation={true}
      loop={games.length > 1}
      centeredSlides={true}
      slidesPerView="auto"
      coverflowEffect={{
        rotate: 35,
        stretch: 200,
        depth: 250,
        modifier: 1,
        slideShadows: true,
      }}
      autoplay={
        active
          ? false
          : {
              delay: 3500,
              disableOnInteraction: false,
            }
      }
      breakpoints={{
        0: {
          slidesPerView: 1,
          spaceBetween: 16,
          effect: 'slide',
        },
        768: {
          slidesPerView: 1,
          spaceBetween: 20,
          effect: 'slide',
        },
        992: {
          slidesPerView: 'auto',
        },
      }}
      modules={[EffectCoverflow, Navigation, Autoplay]}
      onSlideChange={() => setActive(false)}
      className="gameSwiper"
    >
      {games.map((game) => (
        <SwiperSlide key={game._id}>
          <GameSlide
            game={game}
            active={active}
            toggleVideo={handleToggleVideo}
            sectionActive={sectionActive}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default GameSwiper;
