import Navbar from './components/Navbar';
import Home from './sections/Home';
import About from './sections/About';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './components/Footer'; // Import it here
import styles from './App.module.css';

export default function App() {
  return (
    <div className={styles.container}>
      <Navbar />
      <section id="home"><Home /></section>
      <section id="about"><About /></section>
      <section id="projects"><Projects /></section>
      <section id="contact"><Contact /></section>
      <Footer /> {/* Placed OUTSIDE the contact section, at the very end */}
    </div>
  );
}