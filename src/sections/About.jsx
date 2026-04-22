import { motion } from 'framer-motion';
import styles from './About.module.css';

export default function About() {
  const tools = [
    { name: 'VS Code', id: 'vscode' },
    { name: 'Framer', id: 'framer' },
    { name: 'Adobe CC', id: 'adobe' },
    { name: 'Supabase', id: 'supabase' },
    { name: 'Cursor', id: 'cursor' },
    { name: 'Claude', id: 'claude' },
    { name: 'React Native', id: 'reactnative' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, 
        delayChildren: 0.2,   
      },
    },
  };


  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: "easeOut" } 
    },
  };

  return (
    <motion.div 
      className={styles.container}
      id="about"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.3 }} 
    >
      <motion.h2 variants={itemVariants} className={styles.heading}>
        about me
      </motion.h2>
      
      <motion.p variants={itemVariants} className={styles.bio}>
        <span className={styles.textBlue}>I design digital experiences that feel </span>
        <span className={styles.highlightMagenta}>simple, </span>
        <span className={styles.highlightGreen}>friendly, </span>
        <span className={styles.textBlue}>and </span>
        <span className={styles.highlightRed}>intentional.</span>
      </motion.p>
      
      <motion.h3 variants={itemVariants} className={styles.subheading}>
        these are the tools that power my ideas
      </motion.h3>
      
      <div className={styles.toolGrid}>
        {tools.map(tool => (
  
          <motion.span 
            key={tool.id} 
            variants={itemVariants}
            className={`${styles.toolTag} ${styles[tool.id]}`}
          >
            {tool.name}
          </motion.span>
        ))}
      </div>
      
      <motion.div variants={itemVariants} className={styles.actionArea}>
        <div className={styles.arrow}>↓</div>
      </motion.div>
    </motion.div>
  );
}