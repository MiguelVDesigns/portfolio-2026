import { useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');


    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill out all fields.');
      return;
    }


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSuccess('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' }); 
  };

  return (
    <div className={styles.sectionContainer} id="contact">
      <div className={styles.content}>
        <h2 className={styles.heading}>get in touch</h2>
        
        <form className={styles.form} onSubmit={handleSubmit}>
          {error && <p style={{ color: '#ff4d4d', textAlign: 'center' }}>{error}</p>}
          {success && <p style={{ color: '#5ed0c7', textAlign: 'center' }}>{success}</p>}

          <div className={styles.inputGroup}>
            <input 
              type="text" 
              placeholder="name" 
              className={styles.input} 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <input 
              type="email" 
              placeholder="email" 
              className={styles.input} 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <textarea 
            placeholder="your message" 
            className={styles.textarea} 
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
          ></textarea>
          <button type="submit" className={styles.submitBtn}>send message</button>
        </form>
      </div>
    </div>
  );
}