import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import './ScratchCard.css';

const ScratchCard = () => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isWashing, setIsWashing] = useState(false);

  const handleWashClick = () => {
    if (isRevealed || isWashing) return;
    
    setIsWashing(true);
    
    // Simulate washing animation delay
    setTimeout(() => {
      setIsRevealed(true);
      setIsWashing(false);
      
      // Confetti explosion!
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#ffb6c1', '#a8e6cf', '#ffd3b6', '#3498db']
      });
    }, 1500); // 1.5 second wash animation
  };

  return (
    <section className="scratch-section container">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="scratch-wrapper"
      >
        <div className="scratch-text">
          <h2>THE WASH & WIN CHALLENGE</h2>
          <p>Don't have time to scrub? No problem! Just press the magic wash button to instantly clean this pup and unlock your exclusive VIP discount code.</p>
          
          <button 
            className={`btn-wash ${isWashing ? 'washing' : ''} ${isRevealed ? 'hidden' : ''}`} 
            onClick={handleWashClick}
            disabled={isWashing || isRevealed}
          >
            {isWashing ? '🫧 WASHING...' : '🧼 WASH THE DOG!'}
          </button>
        </div>
        
        <div className="scratch-game">
          {/* The clean image underneath */}
          <div className="clean-image-container">
            <img src="/images/gallery_2.png" alt="Clean Happy Dog" />
            
            {/* The revealed discount code */}
            {isRevealed && (
              <motion.div 
                initial={{ scale: 0, x: '-50%', y: '-50%' }}
                animate={{ scale: 1, x: '-50%', y: '-50%' }}
                transition={{ type: 'spring', bounce: 0.5, delay: 0.3 }}
                className="discount-reveal"
              >
                <h3>YOU DID IT! 🎉</h3>
                <div className="code">PUPBAR20</div>
                <p>Use code at checkout for 20% off!</p>
              </motion.div>
            )}
          </div>

          {/* The dirt overlay that fades out */}
          <div className={`dirt-overlay ${isRevealed || isWashing ? 'fading' : ''}`}>
             <div className="dirt-content">
                <h2>DIRTY PUP!</h2>
                <p>Press the wash button!</p>
             </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ScratchCard;
