import { motion } from 'framer-motion';
import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={styles.heroContent}>
      

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }} 
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className={styles.title}>
          Miguel<br />Vallejo
        </h1>
        <h2 className={styles.role}>digital designer</h2>
        <p className={styles.status}>
          — currently focused on <span className={styles.lokul}>Lokul.</span>
        </p>
      </motion.div>
      

      <motion.div 
        className={styles.actionArea}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        <a href="#about" className={styles.cta}>
          learn more about me
        </a>
        <div className={styles.arrow}>↓</div>
      </motion.div>
      
    </div>
  );
}