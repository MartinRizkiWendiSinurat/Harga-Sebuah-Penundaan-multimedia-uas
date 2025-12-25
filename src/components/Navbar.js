import React, { useEffect, useState } from 'react';
import './Navbar.css';

function Navbar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`navbar ${show ? 'navbar__black' : ''}`}>
      <div className="navbar__contents">
        <div className="navbar__left">
          <h1 className="navbar__logo">HARGA SEBUAH PENUNDAAN</h1>

          <div className="navbar__links">
            <a href="#">Beranda</a>
            <a href="#poster">Poster</a>
            <a href="#tentang">Tentang</a>
          </div>
        </div>

        <div className="navbar__right">
          <span className="navbar__icon">🔍</span>
          <span className="navbar__icon">🔔</span>
          <img
            className="navbar__avatar"
            src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
            alt="Avatar"
          />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
