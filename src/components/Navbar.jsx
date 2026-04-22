import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className={styles.headerContainer}>
      <nav className={styles.nav}>

        <div className={styles.hamburger} onClick={toggleMenu}>
          <div className={`${styles.bar} ${isOpen ? styles.active : ''}`}></div>
          <div className={`${styles.bar} ${isOpen ? styles.active : ''}`}></div>
          <div className={`${styles.bar} ${isOpen ? styles.active : ''}`}></div>
        </div>


        <div className={`${styles.links} ${isOpen ? styles.menuOpen : ''}`}>
          <a href="#home" className={styles.navLink} onClick={() => setIsOpen(false)}>home</a>
          <a href="#about" className={styles.navLink} onClick={() => setIsOpen(false)}>about me</a>
          <a href="#projects" className={styles.navLink} onClick={() => setIsOpen(false)}>projects</a>
          <a href="#contact" className={styles.navLink} onClick={() => setIsOpen(false)}>contact me</a>
        </div>
      </nav>
    </header>
  );
}