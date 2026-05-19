import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './PreLoader.css';

const welcomeMessages = [
  "Welcome back to elegance, {name}!",
  "Hello {name}! Ready to look stunning today?",
  "Greetings {name}! Let's find your perfect drape.",
  "Hi {name}, your premium saree experience awaits!",
  "Good to see you again, {name}. Time to shine!",
  "Welcome back, {name}. Beauty is in the details.",
  "Hello {name}! Let's make today special.",
  "Welcome back, {name}! Elevate your style with us.",
  "Hi {name}! Your next perfect look is just a click away.",
  "Always a pleasure, {name}. Let's create magic!"
];

const PreLoader = ({ onComplete }) => {
  const [phase, setPhase] = useState('loading'); // 'loading', 'input', 'message'
  const [inputName, setInputName] = useState('');
  const [message, setMessage] = useState('');
  const [globalCount, setGlobalCount] = useState(null);
  const initRun = useRef(false);

  useEffect(() => {
    if (initRun.current) return;
    initRun.current = true;

    const init = async () => {
      const storedName = localStorage.getItem('psquare_user_name');
      let visitCount = parseInt(localStorage.getItem('psquare_visit_count') || '0', 10);

      if (storedName) {
        // Revisit Flow
        visitCount += 1;
        localStorage.setItem('psquare_visit_count', visitCount.toString());
        
        // Notify local backend
        try {
          const res = await fetch('http://localhost:3001/api/visit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: storedName })
          });
          if (res.ok) {
            const data = await res.json();
            setGlobalCount(data.grandTotal);
          }
        } catch (err) {
          console.error("Failed to fetch global count", err);
        }
        
        const messageIndex = (visitCount - 2) % welcomeMessages.length;
        const msgTemplate = welcomeMessages[Math.max(0, messageIndex)];
        setMessage(msgTemplate.replace('{name}', storedName));
        setPhase('message');
        
        setTimeout(() => {
          onComplete();
        }, 3500);
      } else {
        // First Visit Flow
        setPhase('input');
      }
    };

    init();
  }, [onComplete]);

  const handleNameSubmit = async (e) => {
    e.preventDefault();
    if (!inputName.trim()) return;

    const formattedName = inputName.trim();
    localStorage.setItem('psquare_user_name', formattedName);
    localStorage.setItem('psquare_visit_count', '1');
    
    // Notify local backend
    try {
      const res = await fetch('http://localhost:3001/api/visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formattedName })
      });
      if (res.ok) {
        const data = await res.json();
        setGlobalCount(data.grandTotal);
      }
    } catch (err) {
      console.error("Failed to fetch global count", err);
    }

    setMessage(`Welcome to P-Square Saree, ${formattedName}!`);
    setPhase('message');

    setTimeout(() => {
      onComplete();
    }, 3500);
  };

  return (
    <AnimatePresence>
      <motion.div 
        className="preloader-container"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
      >
        <div className="preloader-content">
          {phase === 'loading' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="preloader-spinner"></div>
            </motion.div>
          )}

          {phase === 'input' && (
            <motion.form 
              className="preloader-form"
              onSubmit={handleNameSubmit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="preloader-title">P-Square Saree</h1>
              <p className="preloader-subtitle">Please enter your name to continue</p>
              <input 
                type="text" 
                className="preloader-input"
                placeholder="Your Name"
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                autoFocus
                required
              />
              <button type="submit" className="preloader-button" disabled={!inputName.trim()}>
                Enter
              </button>
            </motion.form>
          )}

          {phase === 'message' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="preloader-message">{message}</h2>
              {globalCount && (
                <motion.p 
                  className="preloader-counter"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  You are visitor #{globalCount.toLocaleString()}
                </motion.p>
              )}
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PreLoader;
