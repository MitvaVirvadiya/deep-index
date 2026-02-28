import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MousePointer2, Search, ArrowRight, Zap, Lock, Code2, Check, Activity, Shield, Hash } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const navRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -50',
        end: 99999,
        toggleClass: { className: 'nav-scrolled', targets: navRef.current },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-6 py-4 rounded-[2rem] transition-all duration-500 w-[90%] max-w-5xl text-background [&.nav-scrolled]:bg-background/60 [&.nav-scrolled]:backdrop-blur-xl [&.nav-scrolled]:text-primary [&.nav-scrolled]:border [&.nav-scrolled]:border-primary/10"
    >
      <div className="font-heading font-bold text-xl tracking-tight">DeepIndex</div>
      <div className="hidden md:flex items-center gap-8 font-heading text-sm font-medium">
        <a href="#features" className="link-hover">Features</a>
        <a href="#philosophy" className="link-hover">Philosophy</a>
        <a href="#protocol" className="link-hover">Protocol</a>
      </div>
      <button className="magnetic-btn bg-accent text-white px-6 py-2.5 rounded-[2rem] font-heading font-medium text-sm flex items-center gap-2 group overflow-hidden">
        <span className="relative z-10 flex items-center gap-2 group-hover:text-background transition-colors">
          Download Now <ArrowRight size={16} />
        </span>
        <div className="btn-hover-layer"></div>
      </button>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.hero-text', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-[100dvh] w-full overflow-hidden flex items-end justify-start pb-24 md:pb-32 px-6 lg:px-24">
      {/* Background Image matching 'Organic Tech' */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2600&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-primary/80 to-transparent mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-90"></div>
      </div>

      <div className="relative z-10 max-w-4xl">
        <h1 className="flex flex-col gap-2 mb-8 text-white">
          <span className="hero-text text-heading leading-[0.9]">
            Search is the
          </span>
          <span className="hero-text text-huge font-drama italic text-accent pr-12">
            Advantage.
          </span>
        </h1>
        <p className="hero-text text-background/80 font-heading text-lg md:text-xl max-w-xl mb-12">
          Find any file in any nested directory in milliseconds. No cloud. No tracking. Your system stays yours.
        </p>
        <div className="hero-text flex flex-col sm:flex-row gap-4">
          <button className="magnetic-btn bg-accent text-white px-8 py-4 rounded-[2rem] font-heading font-medium text-lg flex items-center justify-center gap-3 group w-fit">
            <span className="relative z-10">Download DeepIndex</span>
            <div className="btn-hover-layer"></div>
          </button>
          <button className="magnetic-btn bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-[2rem] font-heading font-medium text-lg flex items-center justify-center gap-3 hover:bg-white/20 transition-colors w-fit">
            View Protocol
          </button>
        </div>
      </div>
    </section>
  );
};

const CardShuffler = () => {
  const [cards, setCards] = useState([
    { id: 1, title: 'ms-quick-sort', ext: '.rs', time: '1ms' },
    { id: 2, title: 'design-system', ext: '.fig', time: '2ms' },
    { id: 3, title: 'Q3-financials', ext: '.xlsx', time: '1ms' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prev => {
        const newCards = [...prev];
        const last = newCards.pop();
        newCards.unshift(last);
        return newCards;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-background border border-primary/10 rounded-[2rem] p-8 shadow-xl flex flex-col mb-6 h-[400px]">
      <div className="flex items-center gap-3 mb-8">
        <Zap className="text-accent" size={24} />
        <h3 className="font-heading font-bold text-2xl text-primary">Zero Latency</h3>
      </div>
      <p className="font-heading text-dark/70 mb-8 max-w-xs">
        Find any file in any nested directory in milliseconds.
      </p>

      <div className="relative flex-1 mt-4">
        {cards.map((card, idx) => {
          const isTop = idx === 0;
          return (
            <div
              key={card.id}
              className={`absolute left-0 right-0 p-4 border rounded-[1.5rem] bg-white transition-all duration-[800ms] border-primary/5 flexitems-center justify-between shadow-sm`}
              style={{
                top: `${idx * 15}px`,
                scale: 1 - (idx * 0.05),
                zIndex: 10 - idx,
                opacity: 1 - (idx * 0.2),
                transformOrigin: 'top center'
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary font-data text-xs font-bold">
                  {card.ext}
                </div>
                <div>
                  <div className="font-heading font-medium text-sm text-primary">{card.title}</div>
                  <div className="font-data text-xs text-dark/40">~/projects/nested/...</div>
                </div>
              </div>
              <div className="font-data text-xs text-accent font-semibold">{card.time}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const CardTypewriter = () => {
  const fullText = "Connection: OFFLINE\nRouting: LOCAL ONLY\nTelemetry: NULL\nStatus: ISOLATED\n\n> Your system stays yours.";
  const [text, setText] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-primary border border-primary/30 rounded-[2rem] p-8 shadow-xl flex flex-col mb-6 h-[400px]">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Shield className="text-accent" size={24} />
          <h3 className="font-heading font-bold text-2xl text-background">Absolute Privacy</h3>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-background/10">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
          <span className="font-data text-[10px] text-background uppercase">Live Feed</span>
        </div>
      </div>
      <p className="font-heading text-background/70 mb-8 max-w-xs">
        No cloud. No tracking. We have explicitly disabled telemetry.
      </p>

      <div className="flex-1 bg-dark/50 rounded-[1.5rem] p-5 font-data text-sm text-background/80 whitespace-pre-line relative overflow-hidden border border-white/5">
        {text}
        <span className="inline-block w-2 h-4 bg-accent ml-1 animate-pulse align-middle"></span>
      </div>
    </div>
  );
};

const CardScheduler = () => {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

      tl.to(cursorRef.current, { x: 40, y: 60, duration: 0.8, ease: "power2.inOut" })
        .to(cursorRef.current, { scale: 0.8, duration: 0.1, ease: "power1.in" })
        .to('.day-cell-3', { backgroundColor: '#CC5833', color: '#fff', duration: 0.1 })
        .to(cursorRef.current, { scale: 1, duration: 0.1, ease: "power1.out" })
        .to(cursorRef.current, { x: 120, y: 200, duration: 1, ease: "power2.inOut" })
        .to(cursorRef.current, { scale: 0.8, duration: 0.1, ease: "power1.in" })
        .to('.save-btn', { scale: 0.95, duration: 0.1 })
        .to(cursorRef.current, { scale: 1, duration: 0.1, ease: "power1.out" })
        .to('.save-btn', { scale: 1, duration: 0.1 })
        .to(cursorRef.current, { opacity: 0, duration: 0.3 })
        .set(cursorRef.current, { x: 0, y: 0 })
        .set('.day-cell-3', { backgroundColor: 'transparent', color: '#1A1A1A' })
        .to(cursorRef.current, { opacity: 1, duration: 0.3 });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-background border border-primary/10 rounded-[2rem] p-8 shadow-xl flex flex-col mb-6 h-[400px] relative overflow-hidden">
      <div className="flex items-center gap-3 mb-8">
        <Activity className="text-accent" size={24} />
        <h3 className="font-heading font-bold text-2xl text-primary">High Velocity</h3>
      </div>
      <p className="font-heading text-dark/70 mb-8 max-w-xs">
        Designed for editors, developers, designers, and creators who move fast.
      </p>

      <div className="flex-1 border border-primary/10 rounded-[1.5rem] bg-white p-4 flex flex-col relative">
        <div className="flex justify-between mb-4">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
            <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center font-heading text-xs font-medium border border-primary/5 day-cell-${i}`}>
              {day}
            </div>
          ))}
        </div>

        <div className="flex-1 mt-6">
          <div className="flex gap-2 items-center mb-3">
            <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center"><Code2 size={12} className="text-primary" /></div>
            <div className="h-2 w-24 bg-primary/5 rounded"></div>
          </div>
          <div className="flex gap-2 items-center">
            <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center"><Hash size={12} className="text-primary" /></div>
            <div className="h-2 w-16 bg-primary/5 rounded"></div>
          </div>
        </div>

        <button className="save-btn mt-auto bg-primary text-background rounded-full py-2 font-heading text-xs uppercase tracking-wider font-semibold">
          Execute Workflow
        </button>

        <MousePointer2
          ref={cursorRef}
          className="absolute z-20 text-dark drop-shadow-md top-4 left-4"
          size={24}
          fill="white"
        />
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <section id="features" className="py-24 md:py-32 px-6 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <CardShuffler />
        <CardTypewriter />
        <CardScheduler />
      </div>
    </section>
  );
};

const Philosophy = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.phil-word', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
        },
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={containerRef} className="relative py-32 md:py-48 px-6 lg:px-24 bg-dark overflow-hidden flex items-center min-h-[80vh]">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555135114-17f1cfd52a26?q=80&w=2600&auto=format&fit=crop')", filter: "contrast(1.2) grayscale(0.5)" }}
      ></div>

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        <p className="font-heading text-background/50 text-xl md:text-3xl mb-12">
          Most file explorers focus on: hierarchical browsing.
        </p>
        <h2 className="text-background font-drama italic text-5xl md:text-7xl lg:text-8xl leading-none">
          {'We focus on:'.split(' ').map((word, i) => (
            <span key={i} className="phil-word inline-block mr-3 md:mr-5">{word}</span>
          ))}
          <br />
          {''.split(' ').map((word, i) => (
            <span key={i} className="phil-word inline-block mr-3 md:mr-5">{word}</span>
          ))}
          <span className="phil-word inline-block text-accent">instant</span>
          <span className="phil-word inline-block ml-3 md:ml-5">retrieval.</span>
        </h2>
      </div>
    </section>
  );
};

const ProtocolCard = ({ step, title, desc, animType }) => {
  return (
    <div className="w-full h-[100dvh] flex items-center justify-center sticky top-0 protocol-card p-6">
      <div className="bg-background rounded-[3rem] w-full max-w-5xl h-[80vh] shadow-xl border border-primary/10 overflow-hidden flex flex-col md:flex-row relative">
        <div className="flex-1 p-12 md:p-20 flex flex-col justify-center relative z-10">
          <div className="font-data text-accent font-semibold text-lg mb-6">STEP {step}</div>
          <h2 className="font-heading font-bold text-4xl md:text-6xl text-primary mb-6 tracking-tight">{title}</h2>
          <p className="font-heading text-dark/70 text-lg md:text-xl max-w-md">{desc}</p>
        </div>

        <div className="flex-1 bg-primary/5 flex items-center justify-center relative overflow-hidden">
          {animType === 'rotate' && (
            <svg viewBox="0 0 200 200" className="w-[80%] h-[80%] opacity-20 animate-[spin_30s_linear_infinite]">
              <path fill="currentColor" className="text-primary" d="M100 20l5 20h20l-15 15 5 20-15-15-15 15 5-20-15-15h20z" />
              <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="2" fill="none" className="text-primary" />
              <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" fill="none" className="text-primary" />
            </svg>
          )}
          {animType === 'scan' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[70%] h-[70%] grid grid-cols-5 grid-rows-5 gap-2 opacity-20">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div key={i} className="bg-primary rounded-sm"></div>
                ))}
              </div>
              <div className="absolute top-0 left-0 w-full h-[2px] bg-accent shadow-[0_0_15px_rgba(204,88,51,0.8)] animate-[scan_4s_ease-in-out_infinite]"></div>
            </div>
          )}
          {animType === 'wave' && (
            <svg viewBox="0 0 400 200" className="w-full h-full opacity-40">
              <path
                d="M 0 100 Q 50 50 100 100 T 200 100 T 300 100 T 400 100"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                className="text-accent animate-[dash_3s_linear_infinite]"
                strokeDasharray="400"
                strokeDashoffset="400"
              />
              <path
                d="M 0 100 L 400 100"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className="text-primary opacity-50"
              />
            </svg>
          )}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes scan {
          0%, 100% { top: 15%; }
          50% { top: 85%; }
        }
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }
      `}} />
    </div>
  );
};

const Protocol = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');

      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;

        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          pin: true,
          pinSpacing: false,
          endTrigger: containerRef.current,
          end: 'bottom bottom',
          animation: gsap.to(card.querySelector('.bg-background'), {
            scale: 0.9 - (i * 0.05),
            opacity: 0.4,
            filter: 'blur(10px)',
            ease: 'none'
          }),
          scrub: true
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="protocol" ref={containerRef} className="relative bg-dark pb-24">
      <div className="h-[20vh]"></div>
      <ProtocolCard
        step="01"
        title="Install DeepIndex"
        desc="Drop the binary into your system. Zero configuration required. It instantly connects to your native OS hooks."
        animType="rotate"
      />
      <ProtocolCard
        step="02"
        title="Indexing the System"
        desc="A proprietary low-level scanner maps millions of files per second, without degrading system performance."
        animType="scan"
      />
      <ProtocolCard
        step="03"
        title="Start Searching Smarter"
        desc="Summon the prompt. Type what you need. Results appear before you finish the keystroke."
        animType="wave"
      />
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-32 px-6 lg:px-24 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto bg-background rounded-[3rem] p-12 md:p-20 text-center border border-primary/10 shadow-2xl relative z-10">
        <h2 className="font-heading font-bold text-4xl md:text-6xl text-primary mb-6">
          Ready to move fast?
        </h2>
        <p className="font-heading text-dark/70 text-lg md:text-xl mb-12 max-w-xl mx-auto">
          Join the creators who have eliminated search friction from their workflow forever.
        </p>
        <button className="magnetic-btn bg-accent text-white px-10 py-5 rounded-[3rem] font-heading font-bold text-xl flex items-center justify-center gap-3 mx-auto group shadow-[0_10px_40px_rgba(204,88,51,0.3)] hover:shadow-[0_15px_50px_rgba(204,88,51,0.4)]">
          <span className="relative z-10 transition-colors">Start Searching Smarter</span>
          <div className="btn-hover-layer"></div>
        </button>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,rgba(204,88,51,0.05)_0,transparent_50%)] z-0 pointer-events-none"></div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-dark text-background rounded-t-[4rem] px-8 py-16 md:py-24 mt-0 relative z-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2 flex flex-col items-start">
          <h3 className="font-heading font-bold text-3xl mb-4">DeepIndex</h3>
          <p className="font-heading text-background/50 max-w-sm mb-12">
            Precision file retrieval for creators who value velocity and privacy.
          </p>
          <div className="mt-auto flex items-center gap-3 bg-white/5 pr-6 pl-2 py-2 rounded-full border border-white/10">
            <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
            </div>
            <span className="font-data text-xs tracking-widest text-background/80 uppercase">System Operational</span>
          </div>
        </div>

        <div>
          <h4 className="font-data text-xs text-background/40 mb-6 uppercase tracking-wider">Navigation</h4>
          <ul className="space-y-4 font-heading text-sm">
            <li><a href="#features" className="hover:text-accent transition-colors">Features</a></li>
            <li><a href="#philosophy" className="hover:text-accent transition-colors">Philosophy</a></li>
            <li><a href="#protocol" className="hover:text-accent transition-colors">Protocol</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Download</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-data text-xs text-background/40 mb-6 uppercase tracking-wider">Legal</h4>
          <ul className="space-y-4 font-heading text-sm text-background/70">
            <li><a href="#" className="hover:text-background transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-background transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-background transition-colors">Data Protocol</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 text-center font-data text-xs text-background/40">
        &copy; {new Date().getFullYear()} DeepIndex Systems. All rights reserved.
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-background relative selection:bg-accent selection:text-white">
      <div className="noise-overlay pointer-events-none"></div>
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;
