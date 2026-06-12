import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Lenis from 'lenis';
import './App.css';
import ScratchCard from './ScratchCard';
import { Search, ShoppingCart, User, Star, CheckCircle2, Mail, Phone, MapPin, ArrowRight, MessageCircle, X, Send } from 'lucide-react';

/* --- Animations Setup --- */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => setPosition({ x: e.clientX, y: e.clientY });
    const handleMouseOver = (e) => {
      const target = e.target;
      if (target.closest('button') || target.closest('a') || target.closest('.gallery-item') || target.closest('.race-card')) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className={`custom-cursor ${isHovered ? 'hovered' : ''}`}
      animate={{ 
        x: position.x - 15, 
        y: position.y - 15, 
        scale: isHovered ? 1.8 : 1,
        rotate: isHovered ? -15 : 0
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 25, mass: 0.5 }}
    >
      🐾
    </motion.div>
  );
};

/* --- Components --- */
const AnnouncementBar = () => (
  <div className="announcement-bar">
    <p>🎉 Grand Opening! Get 20% off your first grooming session with code <strong>PUPBAR20</strong> 🐶</p>
  </div>
);

const Header = () => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 40);
    });
  }, [scrollY]);

  return (
    <div className={`header-wrapper ${isScrolled ? 'scrolled-wrapper' : ''}`}>
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
        className={`pup-header ${isScrolled ? 'scrolled' : ''}`}
      >
        <div className="logo">pupbar</div>
        <nav className="nav-links">
          <a href="#home" className="hover-underline-nav">Home</a>
          <a href="#shop" className="hover-underline-nav">Shop</a>
          <a href="#about" className="hover-underline-nav">About</a>
          <a href="#blog" className="hover-underline-nav">Blog</a>
        </nav>
        <div className="header-icons">
          <Search size={20} className="icon-hover" />
          <User size={20} className="icon-hover" />
          <div className="cart-wrapper">
             <ShoppingCart size={20} className="icon-hover" />
             <span className="cart-badge">2</span>
          </div>
          <button className="btn-header-book magnetic-btn">BOOK</button>
        </div>
      </motion.header>
    </div>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);

  return (
    <section className="pup-hero">
      <motion.div className="hero-bg-shape" style={{ y: y1 }}></motion.div>
      <div className="hero-content container">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="reviews-card"
        >
          <div className="google-header">
            <div className="g-icon">G</div> GOOGLE REVIEWS
          </div>
          <div className="review-item">
            <div className="rev-user">
               <img src="/images/profile_pic_1_1781129668262.png" alt="User" className="avatar"/>
               <div>
                 <strong>Bella Swan <CheckCircle2 size={12} color="#3498db" fill="#fff"/></strong>
                 <div className="stars">
                   <Star size={10} fill="#f1c40f" color="#f1c40f"/><Star size={10} fill="#f1c40f" color="#f1c40f"/><Star size={10} fill="#f1c40f" color="#f1c40f"/><Star size={10} fill="#f1c40f" color="#f1c40f"/><Star size={10} fill="#f1c40f" color="#f1c40f"/>
                 </div>
               </div>
            </div>
            <p>"PupBar has become an essential part of our pet care routine!"</p>
          </div>
          <div className="review-item">
            <div className="rev-user">
               <img src="/images/profile_pic_2_1781129717100.png" alt="User" className="avatar"/>
               <div>
                 <strong>Emily Grace <CheckCircle2 size={12} color="#3498db" fill="#fff"/></strong>
                 <div className="stars">
                   <Star size={10} fill="#f1c40f" color="#f1c40f"/><Star size={10} fill="#f1c40f" color="#f1c40f"/><Star size={10} fill="#f1c40f" color="#f1c40f"/><Star size={10} fill="#f1c40f" color="#f1c40f"/><Star size={10} fill="#f1c40f" color="#f1c40f"/>
                 </div>
               </div>
            </div>
            <p>"The booking process is easy & the team helps with special requests!"</p>
          </div>
        </motion.div>
        
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="hero-text-area"
        >
          <motion.h1 variants={fadeUp} className="hero-title">
            <div className="title-line">
              GET Y<div className="img-letter pom"><img src="/images/pom_face_1781129597634.png" alt="Dog"/></div>UR
            </div>
            <div className="title-line">
              GR<div className="img-letter spaniel"><img src="/images/spaniel_face_1781129607636.png" alt="Dog"/></div>OM ON
            </div>
          </motion.h1>
          <motion.p variants={fadeUp} className="hero-subtitle">
            Unleash the full potential of pet pampering with PupBar – where your furry friend gets the VIP treatment they deserve.
          </motion.p>
          <motion.button variants={fadeUp} className="btn-pink magnetic-btn">BOOK NOW</motion.button>
        </motion.div>

        <motion.div className="hero-right-img" style={{ y: y2 }}>
          <img src="/images/spaniel_face_1781129607636.png" alt="Spaniel" className="floating-spaniel"/>
        </motion.div>
      </div>
    </section>
  );
};

const WavyPawMarquee = () => {
  const repeatedText = " 🐾 VIP TREATMENT 🐾 PUPBAR SPA 🐾 HAPPY DOGS 🐾 FULL GROOMING ".repeat(10);
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="wavy-marquee-wrapper"
    >
      <svg width="100%" height="auto" viewBox="0 0 1200 200" className="wavy-svg">
        <path id="wave" d="M 0 100 Q 150 180 300 100 T 600 100 T 900 100 T 1200 100 T 1500 100 T 1800 100 T 2100 100 T 2400 100 T 2700 100 T 3000 100" fill="none" />
        <text className="wavy-text">
          <textPath href="#wave" startOffset="0">
            {repeatedText}
            <animate attributeName="startOffset" from="0" to="-600" begin="0s" dur="6s" repeatCount="indefinite" />
          </textPath>
        </text>
      </svg>
    </motion.div>
  );
};

const DogRaces = () => (
  <section className="dog-races container">
    <motion.h2 
      initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
      className="section-title"
    >
      MEET OUR FURRY CLIENTS
    </motion.h2>
    <motion.div 
      variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
      className="races-grid"
    >
      <motion.div variants={fadeUp} className="race-card">
        <div className="race-img-wrapper shape-pink"><img src="/images/frenchie_face_1781129638179.png" alt="French Bulldog"/></div>
        <h3>FRENCH BULLDOG</h3>
      </motion.div>
      <motion.div variants={fadeUp} className="race-card">
        <div className="race-img-wrapper shape-blue"><img src="/images/poodle_face_1781129648765.png" alt="Poodle"/></div>
        <h3>POODLE</h3>
      </motion.div>
      <motion.div variants={fadeUp} className="race-card">
        <div className="race-img-wrapper shape-lime"><img src="/images/husky_face_1781129658595.png" alt="Husky"/></div>
        <h3>HUSKY</h3>
      </motion.div>
    </motion.div>
  </section>
);

const AboutUs = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section className="about-us container">
      <div className="about-images">
        <motion.div style={{ y: y1 }} className="shape-block shape-solid-pink"></motion.div>
        <motion.div style={{ y: y2 }} className="shape-block bg-purple with-img">
           <img src="/images/frenchie_face_1781129638179.png" alt="Dog"/>
        </motion.div>
        <motion.div style={{ y: y1 }} className="shape-block bg-green with-img circle">
           <img src="/images/sunglasses_dog_1781129616857.png" alt="Cool Dog"/>
        </motion.div>
        <motion.div style={{ y: y2 }} className="shape-block shape-solid-blue arch"></motion.div>
      </div>
      <motion.div 
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
        className="about-content"
      >
        <motion.h2 variants={fadeUp}>ABOUT US</motion.h2>
        <motion.p variants={fadeUp}>
          PupBar is not just a pet grooming spot; it's a vision brought to life in 2023. Born out of the desire to offer more choice and convenience to pet owners, PupBar is an innovative concept that empowers expert groomers while creating a supportive and welcoming environment.
        </motion.p>
        <motion.button variants={fadeUp} className="btn-pink magnetic-btn">LEARN MORE</motion.button>
      </motion.div>
    </section>
  );
};

const HowWeGroom = () => (
  <section className="how-we-groom container">
    <motion.h2 
      initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
      className="section-title centered"
    >
      HOW WE GROOM!
    </motion.h2>
    <motion.div 
      variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
      className="groom-cards"
    >
      <motion.div variants={fadeUp} className="g-card bg-light-pink hover-lift">
        <div className="card-img"><img src="/images/poodle_face_1781129648765.png" alt="Grooming"/></div>
        <h3>GROOMING</h3>
        <p>VIP treatment that leaves your furry friend looking and feeling like the ultimate trendsetter!</p>
        <a href="#learn" className="learn-link">LEARN MORE</a>
      </motion.div>
      <motion.div variants={fadeUp} className="g-card bg-light-blue hover-lift">
        <div className="card-img"><img src="/images/pom_face_1781129597634.png" alt="Wash"/></div>
        <h3>WASH STATIONS</h3>
        <p>At Pupbar's wash stations, bath time is a spa experience, leaving your pup refreshed and revitalized!</p>
        <a href="#learn" className="learn-link">LEARN MORE</a>
      </motion.div>
      <motion.div variants={fadeUp} className="g-card bg-light-lime hover-lift">
        <div className="card-img"><img src="/images/husky_face_1781129658595.png" alt="Full Service"/></div>
        <h3>FULL SERVICE</h3>
        <p>Our full-service spa and grooming menu ensures that your furry friend stays looking and feeling absolutely fabulous!</p>
        <a href="#learn" className="learn-link">LEARN MORE</a>
      </motion.div>
    </motion.div>
    <motion.div 
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
      className="center-btn"
    >
      <button className="btn-pink magnetic-btn">OUR SERVICES</button>
    </motion.div>
  </section>
);

const PriceList = () => (
  <section className="price-list container">
    <motion.h2 
      initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
      className="section-title centered"
    >
      SPA MENU & PRICING
    </motion.h2>
    <motion.div 
      variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
      className="price-grid"
    >
      {[
        { t: "Bath & Brush", p: "Premium shampoo, blow dry, thorough brush out.", pr: "$45+" },
        { t: "Full Grooming", p: "Bath, haircut, nail trim, ear cleaning.", pr: "$75+" },
        { t: "Puppy Trim", p: "Gentle intro to grooming for puppies under 6 months.", pr: "$35+" },
        { t: "De-Shedding Treatment", p: "Specialized shampoo and intense undercoat removal.", pr: "$20+" },
        { t: "Nail Trim & Grind", p: "Smooth, rounded nails to prevent scratching.", pr: "$15" },
        { t: "Teeth Brushing", p: "Enzymatic toothpaste and breath freshener spray.", pr: "$10" }
      ].map((item, idx) => (
        <motion.div variants={fadeUp} className="price-item" key={idx}>
          <div className="price-info">
            <h4>{item.t}</h4>
            <p>{item.p}</p>
          </div>
          <div className="price-action">
            <div className="price-tag">{item.pr}</div>
            <button className="btn-add-cart"><ShoppingCart size={16} /> BOOK</button>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </section>
);

const REVIEWS_DATA = [
  { id: 1, author: 'Emily Grace', tag: 'Absolutely Essential!', text: 'PupBar has saved me a lot of trouble! My fur baby always comes out looking like a model.', rating: 5, bg: 'bg-light-lime', img: '/images/profile_pic_1_1781129668262.png' },
  { id: 2, author: 'Sarah M.', tag: 'Fabulous service!', text: 'The staff is super friendly and attentive, making every visit a delightful experience for my poodle.', rating: 5, bg: 'bg-white', img: '/images/profile_pic_2_1781129717100.png' },
  { id: 3, author: 'Jessica T.', tag: 'Highly Recommended', text: 'Best grooming salon in town! They really know how to handle anxious dogs with care.', rating: 5, bg: 'bg-light-pink', img: '/images/profile_pic_1_1781129668262.png' },
  { id: 4, author: 'Michael R.', tag: 'Great Value', text: 'Affordable prices for such premium service. The wash stations are always sparkling clean.', rating: 4, bg: 'bg-light-lime', img: '/images/profile_pic_2_1781129717100.png' },
  { id: 5, author: 'Amanda B.', tag: 'So convenient', text: 'Booking online was a breeze, and they did a fantastic job on the de-shedding treatment.', rating: 5, bg: 'bg-white', img: '/images/profile_pic_1_1781129668262.png' }
];

const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % REVIEWS_DATA.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getReview = (offset) => REVIEWS_DATA[(activeIndex + offset + REVIEWS_DATA.length) % REVIEWS_DATA.length];

  const leftReview = getReview(-1);
  const centerReview = getReview(0);
  const rightReview = getReview(1);

  return (
    <section className="reviews container">
      <motion.h2 
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
        className="section-title centered"
      >
        PAW-SOME REVIEWS
      </motion.h2>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
        className="review-cards-wrapper"
      >
        <div className={`r-card tilted-left ${leftReview.bg} review-transition`} key={`l-${leftReview.id}`}>
          <img src={leftReview.img} alt="Avatar" className="r-avatar"/>
          <h3>{leftReview.author.toUpperCase()}'S REVIEW</h3>
          <p className="r-tag">{leftReview.tag}</p>
        </div>
        <div className={`r-card center-card ${centerReview.bg} review-transition`} key={`c-${centerReview.id}`}>
          <div className="r-header">
            <h3>{centerReview.tag.toUpperCase()}</h3>
            <div className="stars">
               {[...Array(centerReview.rating)].map((_, i) => <Star key={i} size={12} fill="#2ecc71" color="#2ecc71"/>)}
            </div>
          </div>
          <p className="r-text">{centerReview.text}</p>
          <span className="r-author">{centerReview.author}</span>
        </div>
        <div className={`r-card tilted-right ${rightReview.bg} review-transition`} key={`r-${rightReview.id}`}>
          <img src={rightReview.img} alt="Avatar" className="r-avatar"/>
          <h3>{rightReview.author.toUpperCase()}'S THOUGHTS</h3>
          <p className="r-tag">{rightReview.tag}</p>
        </div>
      </motion.div>
    </section>
  );
};

const Gallery = () => (
  <section className="gallery-section container">
    <motion.h2 
      initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
      className="section-title centered"
    >
      HAPPY CLIENTS
    </motion.h2>
    <motion.div 
      variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
      className="gallery-grid"
    >
      {['gallery_1.jpg', 'gallery_2.png', 'gallery_3.jpg', 'gallery_4.png'].map((img, idx) => (
        <motion.div variants={fadeUp} className="gallery-item" key={idx}>
          <img src={`/images/${img}`} alt="Happy dog getting groomed" />
        </motion.div>
      ))}
    </motion.div>
  </section>
);

const FooterMarquee = () => (
  <div className="footer-marquee-section">
    <div className="marquee bg-light-lime">
      <span>🐶 Bath 🐶 Brush 🐶 Blow Dry 🐶 Paw Pad Trim 🐶 Nail Clipping 🐶 Ear Cleaning 🐶 Bath 🐶 Brush 🐶 Blow Dry 🐶 Paw Pad Trim </span>
    </div>
  </div>
);

const PreFooterCTA = () => (
  <section className="pre-footer-cta container">
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
      className="cta-box bg-light-blue"
    >
      <h2>READY TO PAMPER YOUR PET?</h2>
      <p>Join our pack of happy dogs and satisfied owners. Your furry friend's VIP spa day awaits!</p>
      <button className="btn-pink magnetic-btn">BOOK YOUR VISIT</button>
    </motion.div>
  </section>
);

const Footer = () => (
  <footer className="premium-footer dark-mode">
    <motion.div 
      variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}
      className="footer-top container"
    >
      <div className="footer-grid">
        <motion.div variants={fadeUp} className="footer-brand">
          <h3>Ready for a fresh look?</h3>
          <p>Premium grooming services for the modern pet. We treat your furry friends like family.</p>
          <form className="newsletter-form premium-input">
            <input type="email" placeholder="Enter your email" required />
            <button type="button" className="btn-circle-arrow"><ArrowRight size={24} /></button>
          </form>
        </motion.div>
        
        <motion.div variants={fadeUp} className="footer-links">
          <h4>EXPLORE</h4>
          <ul>
            <li><a href="#about" className="hover-underline">About Us</a></li>
            <li><a href="#services" className="hover-underline">Our Services</a></li>
            <li><a href="#pricing" className="hover-underline">Pricing Menu</a></li>
            <li><a href="#book" className="hover-underline">Book Appointment</a></li>
          </ul>
        </motion.div>

        <motion.div variants={fadeUp} className="footer-contact">
          <h4>CONTACT</h4>
          <ul>
            <li><a href="tel:5551234567" className="hover-underline">(555) 123-4567</a></li>
            <li><a href="mailto:hello@pupbar.com" className="hover-underline">hello@pupbar.com</a></li>
            <li>123 Grooming Lane, NY</li>
          </ul>
          <div className="social-icons">
            <a href="#" className="magnetic-btn">IG</a>
            <a href="#" className="magnetic-btn">FB</a>
            <a href="#" className="magnetic-btn">TW</a>
          </div>
        </motion.div>
      </div>
    </motion.div>
    
    <div className="giant-footer-logo">pupbar</div>

    <div className="footer-bottom container">
      <p>&copy; {new Date().getFullYear()} PupBar. All rights reserved.</p>
      <div className="footer-legal">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
      </div>
    </div>
  </footer>
);

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="chatbot-wrapper">
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="chat-window"
        >
          <div className="chat-header">
            <div className="chat-title">
              <span className="chat-avatar">🐶</span>
              PupBot
            </div>
            <button onClick={() => setIsOpen(false)} className="close-btn"><X size={18} /></button>
          </div>
          <div className="chat-body">
            <div className="chat-bubble bot">
              Hi there! 👋 How can we pamper your pup today?
            </div>
          </div>
          <div className="chat-input-area">
            <input type="text" placeholder="Type a message..." />
            <button className="send-btn"><Send size={16} /></button>
          </div>
        </motion.div>
      )}
      
      <button className={`chatbot-toggle ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
};

function App() {
  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="pupbar-app">
      <CustomCursor />
      <AnnouncementBar />
      <Header />
      <Hero />
      <WavyPawMarquee />
      <DogRaces />
      <AboutUs />
      <HowWeGroom />
      <ScratchCard />
      <WavyPawMarquee />
      <PriceList />
      <Reviews />
      <Gallery />
      <FooterMarquee />
      <PreFooterCTA />
      <Footer />
      <ChatBot />
    </div>
  );
}

export default App;
