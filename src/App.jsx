import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { MapPin, Calendar, Clock, Heart, Phone, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

// ═══════════════════════════════════
//  SPARKLE CANVAS — gold dust on
//  deep emerald background
// ═══════════════════════════════════
const SparkleCanvas = () => {
    const ref = useRef(null);
    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let raf;
        const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
        resize();
        window.addEventListener('resize', resize);

        const particles = Array.from({ length: 70 }, () => ({
            x:     Math.random() * window.innerWidth,
            y:     Math.random() * window.innerHeight,
            r:     Math.random() * 1.6 + 0.3,
            dx:    (Math.random() - 0.5) * 0.28,
            dy:    -(Math.random() * 0.38 + 0.07),
            alpha: Math.random() * 0.5 + 0.08,
            phase: Math.random() * Math.PI * 2,
        }));

        let t = 0;
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            t += 0.016;
            particles.forEach(p => {
                p.x += p.dx + 0.18 * Math.sin(t + p.phase);
                p.y += p.dy;
                if (p.y < -6)  { p.y = canvas.height + 6; p.x = Math.random() * canvas.width; }
                if (p.x < -6)   p.x = canvas.width + 6;
                if (p.x > canvas.width + 6) p.x = -6;
                const a = p.alpha * (0.5 + 0.5 * Math.sin(t * 0.8 + p.phase));
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(212, 175, 55, ${a})`;
                ctx.fill();
            });
            raf = requestAnimationFrame(draw);
        };
        draw();
        return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
    }, []);
    return <canvas ref={ref} id="bgCanvas" />;
};

// ═══════════════════════════════════
//  SCROLL REVEAL
// ═══════════════════════════════════
const Reveal = ({ children, delay = 0, y = 28 }) => (
    <motion.div
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
        {children}
    </motion.div>
);

// ═══════════════════════════════════
//  LETTER REVEAL
// ═══════════════════════════════════
const LetterReveal = ({ text, delay = 0.3 }) => (
    <motion.span initial="hidden" whileInView="visible" viewport={{ once: true }} aria-label={text}>
        {text.split('').map((ch, i) => (
            <motion.span
                key={i}
                variants={{ hidden:{ opacity:0, y:16 }, visible:{ opacity:1, y:0 } }}
                transition={{ duration: 0.45, delay: delay + i * 0.045, ease: [0.16, 1, 0.3, 1] }}
                style={{ display:'inline-block', whiteSpace: ch === ' ' ? 'pre' : 'normal' }}
            >
                {ch}
            </motion.span>
        ))}
    </motion.span>
);

// ═══════════════════════════════════
//  SHARED UI
// ═══════════════════════════════════
const Divider = () => <div className="divider"><div className="divider-gem" /></div>;
const Label = ({ text }) => (
    <div className="label">
        <span className="label-line" />{text}<span className="label-line r" />
    </div>
);

// ═══════════════════════════════════════════════════════════════════════════════
//  HERO
// ═══════════════════════════════════════════════════════════════════════════════
const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const y       = useTransform(scrollYProgress, [0, 1], [0, 70]);
    const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

    return (
        <section className="hero-section" ref={ref}>
            <div className="botanical-corners" />
            <motion.div style={{ y, opacity, position:'relative', zIndex:1, width:'100%', textAlign:'center' }}>

                <Reveal delay={0}>
                    <div style={{ display:'inline-block', marginBottom:'2.5rem' }}>
                        <div className="photo-frame">
                            <div className="corner corner-tl" /><div className="corner corner-tr" />
                            <div className="corner corner-bl" /><div className="corner corner-br" />
                            <div className="photo-container">
                                <img
                                    src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=900"
                                    alt="Wedding Couple"
                                />
                            </div>
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={0.2}>
                    <p className="hero-eyebrow">You are cordially invited to celebrate</p>
                </Reveal>

                <Reveal delay={0.32}>
                    <span className="hero-monogram shimmer-gold">Sarah &amp; James</span>
                </Reveal>

                <Reveal delay={0.5}>
                    <h2 style={{ color:'var(--text-muted)', letterSpacing:'0.3em', fontFamily:'var(--ff-serif)', fontSize:'clamp(0.8rem,2vw,1.1rem)', textTransform:'uppercase', marginBottom:0 }}>
                        <LetterReveal text="THE WEDDING" delay={0.55} />
                    </h2>
                </Reveal>

                <Reveal delay={0.75}>
                    <div className="date-badge">
                        <span>✦</span>
                        <span>Saturday · June 6 · 2026</span>
                        <span>✦</span>
                    </div>
                </Reveal>

                <Reveal delay={1}>
                    <div className="scroll-nudge">
                        <div className="scroll-line" />
                        Scroll
                    </div>
                </Reveal>
            </motion.div>
        </section>
    );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  SAVE THE DATE
// ═══════════════════════════════════════════════════════════════════════════════
const SaveTheDate = () => (
    <section className="section save-section">
        <div className="botanical-corners" />
        <div style={{ position:'relative', zIndex:1, width:'100%', display:'flex', justifyContent:'center' }}>
            <div className="card">
                <div className="card-shine" />
                <Reveal><Label text="An Invitation" /></Reveal>
                <Reveal delay={0.1}>
                    <span className="cursive shimmer-gold">Save the Date</span>
                </Reveal>
                <Reveal delay={0.2}>
                    <h2>06 · 06 · 2026</h2>
                </Reveal>
                <Divider />
                <Reveal delay={0.3}>
                    <p style={{ maxWidth:'500px', margin:'0 auto', lineHeight:1.95 }}>
                        With hearts full of joy we invite you to share in the love
                        and celebration of our wedding day.
                        Your presence is the greatest gift.
                    </p>
                </Reveal>
                <Reveal delay={0.45}>
                    <div className="couple-names">
                        <div className="couple-name-block">
                            <Heart size={18} fill="var(--gold)" color="var(--gold)" />
                            <p className="name">Sarah Wilson</p>
                        </div>
                        <span className="ampersand shimmer-gold">{'&'}</span>
                        <div className="couple-name-block">
                            <Heart size={18} fill="var(--gold)" color="var(--gold)" />
                            <p className="name">James Anderson</p>
                        </div>
                    </div>
                </Reveal>
            </div>
        </div>
    </section>
);

// ═══════════════════════════════════════════════════════════════════════════════
//  TIMER
// ═══════════════════════════════════════════════════════════════════════════════
const Timer = () => {
    const [time, setTime] = useState({ days:0, hours:0, minutes:0, seconds:0 });
    useEffect(() => {
        const target = new Date('June 6, 2026 10:00:00').getTime();
        const tick = () => {
            const d = target - Date.now();
            if (d < 0) return;
            setTime({ days:Math.floor(d/86400000), hours:Math.floor((d%86400000)/3600000), minutes:Math.floor((d%3600000)/60000), seconds:Math.floor((d%60000)/1000) });
        };
        tick(); const id = setInterval(tick,1000); return () => clearInterval(id);
    }, []);

    const units = [
        { val:time.days,    label:'Days'    },
        { val:time.hours,   label:'Hours'   },
        { val:time.minutes, label:'Minutes' },
        { val:time.seconds, label:'Seconds' },
    ];

    return (
        <section className="section timer-section">
            <div style={{ position:'relative', zIndex:1, width:'100%', display:'flex', justifyContent:'center' }}>
                <div className="card">
                    <div className="card-shine" />
                    <Reveal><Label text="Counting Down" /></Reveal>
                    <Reveal delay={0.1}>
                        <span className="cursive shimmer-gold" style={{ fontSize:'clamp(1.9rem,5vw,3.3rem)' }}>
                            Until We Say "I Do"
                        </span>
                    </Reveal>
                    <Divider />
                    <Reveal delay={0.25}>
                        <div className="timer-grid">
                            {units.map(({ val, label }) => (
                                <motion.div
                                    key={label} className="timer-item"
                                    whileHover={{ scale:1.05, y:-4 }}
                                    transition={{ type:'spring', stiffness:280, damping:18 }}
                                >
                                    <AnimatePresence mode="wait">
                                        <motion.span
                                            key={val} className="timer-value shimmer-gold"
                                            initial={{ opacity:0, y:-12, filter:'blur(5px)' }}
                                            animate={{ opacity:1, y:0,   filter:'blur(0)' }}
                                            exit={{   opacity:0, y:12,  filter:'blur(5px)' }}
                                            transition={{ duration:0.3 }}
                                        >
                                            {String(val).padStart(2,'0')}
                                        </motion.span>
                                    </AnimatePresence>
                                    <span className="timer-label">{label}</span>
                                </motion.div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  EVENT DETAILS
// ═══════════════════════════════════════════════════════════════════════════════
const EventDetails = () => {
    const details = [
        { icon:<Calendar size={16} color="var(--gold)" />, label:'Date',  value:'Saturday, June 6, 2026' },
        { icon:<Clock    size={16} color="var(--gold)" />, label:'Time',  value:'Ceremony begins at 10:00 AM' },
        { icon:<MapPin   size={16} color="var(--gold)" />, label:'Venue', value:'Grand Rose Ballroom, Manhattan, New York' },
    ];
    return (
        <section className="section event-section">
            <div className="botanical-corners" />
            <div style={{ position:'relative', zIndex:1, width:'100%', display:'flex', justifyContent:'center' }}>
                <div className="card">
                    <div className="card-shine" />
                    <Reveal><Label text="The Ceremony" /></Reveal>
                    <Reveal delay={0.1}>
                        <span className="cursive shimmer-gold" style={{ fontSize:'clamp(1.9rem,5vw,3.3rem)' }}>
                            Event Details
                        </span>
                    </Reveal>
                    <Divider />
                    <div style={{ marginTop:'1rem' }}>
                        {details.map(({ icon, label, value }, i) => (
                            <Reveal key={label} delay={0.15 + i * 0.12}>
                                <div className="detail-row">
                                    <div className="detail-icon">{icon}</div>
                                    <div>
                                        <p className="detail-label">{label}</p>
                                        <p className="detail-value">{value}</p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  LOCATION MAP
// ═══════════════════════════════════════════════════════════════════════════════
const LocationMap = () => (
    <section className="section map-section">
        <div style={{ position:'relative', zIndex:1, width:'100%', display:'flex', justifyContent:'center' }}>
            <div className="card">
                <div className="card-shine" />
                <Reveal><Label text="Find Us" /></Reveal>
                <Reveal delay={0.1}>
                    <span className="cursive shimmer-gold" style={{ fontSize:'clamp(1.9rem,5vw,3.3rem)' }}>
                        Join Us At
                    </span>
                </Reveal>
                <Reveal delay={0.2}>
                    <p>Grand Rose Ballroom · 123 Wedding Ave · New York, NY</p>
                </Reveal>
                <Reveal delay={0.35}>
                    <div className="map-container">
                        <iframe
                            title="venue" width="100%" height="100%" frameBorder="0" style={{ border:0 }}
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.2528082187!2d-74.11976373946229!3d40.697403442233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1710324000000!5m2!1sen!2sin"
                            allowFullScreen
                        />
                    </div>
                </Reveal>
            </div>
        </div>
    </section>
);

// ═══════════════════════════════════════════════════════════════════════════════
//  RSVP / THANKS
// ═══════════════════════════════════════════════════════════════════════════════
const Thanks = () => {
    const handleClick = useCallback((e) => {
        const btn = e.currentTarget;
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top  - size / 2;
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;`;
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 700);

        // Gold confetti
        const fire = (angle, origin) =>
            confetti({ particleCount:70, angle, spread:65, origin,
                colors:['#d4a843','#f0d080','#c07840','#fff8d0','#a87830'] });
        fire(60,  { x:0.2, y:0.65 });
        fire(90,  { x:0.5, y:0.65 });
        fire(120, { x:0.8, y:0.65 });

        setTimeout(() => alert('Thank you for your RSVP! We look forward to celebrating with you. 💛'), 500);
    }, []);

    return (
        <section className="section thanks-section">
            <div className="botanical-corners" />
            <div style={{ position:'relative', zIndex:1, width:'100%', display:'flex', justifyContent:'center' }}>
                <div className="card">
                    <div className="card-shine" />
                    <Reveal><Label text="We Await You" /></Reveal>
                    <Reveal delay={0.1}>
                        <span className="cursive shimmer-gold">Thank You</span>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <h2>We Can't Wait to See You</h2>
                    </Reveal>
                    <Divider />
                    <Reveal delay={0.3}>
                        <p style={{ maxWidth:'460px', margin:'0 auto', lineHeight:1.95 }}>
                            Your presence at our wedding is the greatest gift of all.
                            Please confirm your attendance so we can celebrate this
                            beautiful day together.
                        </p>
                    </Reveal>
                    <Reveal delay={0.45}>
                        <div className="btn-wrap">
                            <button className="btn-rsvp" onClick={handleClick}>
                                <span className="btn-fill" />
                                <span className="btn-text">RSVP Now</span>
                            </button>
                        </div>
                    </Reveal>
                    <Reveal delay={0.6}>
                        <div className="contact-row">
                            <div className="contact-item"><Phone size={12} /> +1 (555) 000-0000</div>
                            <div className="contact-item"><Mail  size={12} /> hello@sarahandjames.com</div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

// ═══════════════════════════════════════════════════════════════════════════════
//  APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
    return (
        <>
            <SparkleCanvas />
            <div className="page-wrap">
                <Hero />
                <SaveTheDate />
                <Timer />
                <EventDetails />
                <LocationMap />
                <Thanks />
                <footer className="footer">
                    ❧ &nbsp; Sarah &amp; James &nbsp; · &nbsp; 06.06.2026 &nbsp; ❧
                </footer>
            </div>
        </>
    );
}
