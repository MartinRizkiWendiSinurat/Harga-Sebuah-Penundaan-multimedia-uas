import React from 'react';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import Row from '../components/Row';
import PosterSection from '../components/PosterSection';
import Synopsis from '../components/Synopsis';
import Footer from '../components/Footer';
import { movieCategories } from '../data/videos';
import './Home.css';

function Home() {
  return (
    <div className="home">
      {/* Navbar */}
      <Navbar />

      {/* Banner / Hero */}
      <Banner />

      {/* Trending */}
      <Row
        title="Sedang Tren Sekarang"
        movies={movieCategories.trending}
      />

      {/* Poster besar (tengah) */}
      <section id="poster">
        <PosterSection />
      </section>

      {/* Synopsis */}
      <section id="tentang">
        <Synopsis />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
