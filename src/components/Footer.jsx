import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <p className={styles.copyright}>© 2026 MIGUEL VALLEJO</p>
        
        <div className={styles.footerLinks}>
          <a 
            href="https://www.linkedin.com/in/miguevallejo/" 
            target="_blank" 
            rel="noreferrer"
          >
            LINKEDIN
          </a>
          <a href="mailto:migueface@live.com">
            EMAIL
          </a>
        </div>
      </div>
    </footer>
  );
}