import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 
import styles from './Projects.module.css';

import lokulImg from '../assets/lokul.png';
import catchImg from '../assets/catch.png';
import gestaltImg from '../assets/gestalt.png';

export default function Projects() {
  const scrollRef = useRef(null);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);
  

  const [selectedImage, setSelectedImage] = useState(null);


  const projects = [
    { 
      id: 'lokul', 
      title: 'Lokul', 
      category: 'Mobile App / UX', 
      desc: 'Hyperlocal event discovery platform building community in Orlando and Miami.', 
      color: '#6a75f6', 
      image: lokulImg,
      link: 'https://lokul.live',
      isOverlay: false
    },
    { 
      id: 'catch', 
      title: 'Catch & Release', 
      category: 'AR / Immersive', 
      desc: 'An educational Augmented Reality fishing experience designed for immersive platforms.', 
      color: '#5ed0c7', 
      image: catchImg,
      link: 'https://clip-essay-09730889.figma.site/',
      isOverlay: false
    },
    { 
      id: 'gestalt', 
      title: 'Gestalt Studies', 
      category: 'Visual Design', 
      desc: 'A series of 2D design studies exploring proximity, similarity, and visual path.', 
      color: '#7886ba', 
      image: gestaltImg,
      isOverlay: true 
    }
  ];

  const checkScrollPosition = () => {
    const { current } = scrollRef;
    if (current) {
      const { scrollLeft, offsetWidth, scrollWidth } = current;
      setIsAtStart(scrollLeft <= 5);
      setIsAtEnd(Math.ceil(scrollLeft + offsetWidth) >= scrollWidth - 5);
    }
  };

  useEffect(() => {
    const { current } = scrollRef;
    if (current) {
      current.addEventListener('scroll', checkScrollPosition);
      checkScrollPosition();
      window.addEventListener('resize', checkScrollPosition);
    }
    return () => {
      if (current) current.removeEventListener('scroll', checkScrollPosition);
      window.removeEventListener('resize', checkScrollPosition);
    };
  }, []);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const scrollAmount = window.innerWidth * 0.5;
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className={styles.sectionContainer} id="projects">
      <motion.h2 
        className={styles.heading}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        recent projects
      </motion.h2>
      
      <motion.div 
        className={styles.carouselContainer}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        
        <div className={styles.horizontalWrapper} ref={scrollRef}>
          {projects.map((project) => (
            <div key={project.id} className={styles.card}>
              <div className={styles.imageBox} style={{ borderColor: project.color }}>
                <img src={project.image} alt={project.title} className={styles.projectImage} />
                <div className={styles.categoryBadge} style={{ backgroundColor: project.color }}>
                  {project.category}
                </div>
              </div>
              
              <div className={styles.info}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.desc}</p>
                

                {project.isOverlay ? (
                  <button 
                    className={styles.viewBtn}
                    onClick={() => setSelectedImage(project.image)}
                  >
                    view full image
                  </button>
                ) : (
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    className={styles.viewBtn}
                    style={{ display: 'inline-block', textDecoration: 'none' }}
                  >
                    view project
                  </a>
                )}

              </div>
            </div>
          ))}
        </div>

        <div className={styles.navControls}>
          <button 
            className={`${styles.navBtn} ${isAtStart ? styles.hiddenBtn : ''}`} 
            onClick={() => scroll('left')}
            aria-label="Previous Project"
          >
            ←
          </button>
          <button 
            className={`${styles.navBtn} ${isAtEnd ? styles.hiddenBtn : ''}`} 
            onClick={() => scroll('right')}
            aria-label="Next Project"
          >
            →
          </button>
        </div>

      </motion.div>
      
      <div className={styles.scrollHint}>use buttons or swipe to explore</div>


      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)} 
          >
            <div className={styles.overlayContent} onClick={(e) => e.stopPropagation()}>
              <button className={styles.closeBtn} onClick={() => setSelectedImage(null)}>
                ✕
              </button>
              <img src={selectedImage} alt="Full Screen View" className={styles.fullImage} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}