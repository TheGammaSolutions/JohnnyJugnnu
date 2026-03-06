import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ProtocolCard = ({ number, title, subtitle, desc, children }) => {
    return (
        <div className="protocol-card sticky top-0 h-[100dvh] w-full flex items-center justify-center bg-background py-10 px-4 transition-colors">
            <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center bg-card/40 backdrop-blur-3xl p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-foreground/5 h-auto md:h-[70vh] shadow-2xl overflow-hidden relative">
                <div className="flex flex-col gap-4 md:gap-6 relative z-10">
                    <span className="text-data text-primary text-sm uppercase tracking-[0.4em] font-bold">Culinary Phase {number}</span>
                    <div>
                        <h3 className="text-foreground text-4xl md:text-6xl font-black uppercase tracking-tighter">{title}</h3>
                        <p className="text-primary font-playfair italic text-xl md:text-2xl mt-2">{subtitle}</p>
                    </div>
                    <p className="text-foreground/60 text-lg leading-relaxed max-w-md font-medium">{desc}</p>
                </div>
                <div className="flex items-center justify-center h-full">
                    {children}
                </div>
            </div>
        </div>
    );
};

const Protocol = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const cards = gsap.utils.toArray(".protocol-card");
            cards.forEach((card, i) => {
                if (i < cards.length - 1) {
                    gsap.timeline({
                        scrollTrigger: {
                            trigger: cards[i + 1],
                            start: "top 100%",
                            end: "top 0%",
                            scrub: true,
                        }
                    })
                        .to(card, {
                            // Elements now stack without getting scaled or blurred
                            ease: "none"
                        });
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} id="protocol" className="relative">
            <ProtocolCard
                number="01"
                title="DNA"
                subtitle="Biological Sourcing"
                desc="We cut no corners. Only the purest cuts of beef and poultry, tracked from origin. Every patty is hand-formed with precision engineering."
            >
                <div className="w-64 h-64 relative">
                    <svg viewBox="0 0 100 100" className="w-full h-full text-primary animate-[spin_15s_linear_infinite]">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5,5" />
                        <path d="M50 5 L50 95 M5 50 L95 50" stroke="currentColor" strokeWidth="0.2" />
                        {[...Array(12)].map((_, i) => (
                            <circle key={i} cx="50" cy="50" r={5 + i * 4} fill="none" stroke="currentColor" strokeWidth="0.1" opacity={1 - i * 0.08} />
                        ))}
                    </svg>
                </div>
            </ProtocolCard>

            <ProtocolCard
                number="02"
                title="Fusion"
                subtitle="Kinetic Caramelization"
                desc="Applying precision kinetic heat to achieve the perfect Maillard reaction. A scanning environment ensuring every micron of the crust is calibrated."
            >
                <div className="w-64 h-64 relative bg-foreground/5 rounded-3xl overflow-hidden border border-foreground/10">
                    <div className="absolute inset-0 grid grid-cols-10 grid-rows-10 opacity-10">
                        {[...Array(100)].map((_, i) => (
                            <div key={i} className="border-[0.5px] border-foreground/20" />
                        ))}
                    </div>
                    <div className="absolute top-0 left-0 w-full h-1 bg-brand-brown shadow-[0_0_20px_rgba(197,163,93,1)] animate-[scan_2.5s_ease-in-out_infinite]" />
                    <style>{`
            @keyframes scan {
              0% { top: 0% }
              50% { top: 100% }
              100% { top: 0% }
            }
          `}</style>
                    <div className="absolute inset-0 flex items-center justify-center opacity-20">
                        <span className="text-data text-[10px] text-primary rotate-90">THERMAL SCAN ACTIVE</span>
                    </div>
                </div>
            </ProtocolCard>

            <ProtocolCard
                number="03"
                title="Builder"
                subtitle="Structural Integrity"
                desc="Architecture in a bun. Every leaf of lettuce, every drop of our signature Jugnu sauce, placed with surgical intent for the ultimate flavor pivot."
            >
                <div className="w-full h-40 flex flex-col items-center justify-center gap-4">
                    <svg viewBox="0 0 200 60" className="w-full h-full text-primary">
                        <path
                            id="waveform"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            d="M0 30 Q 20 10, 40 30 T 80 30 T 120 30 T 160 30 T 200 30"
                            className="animate-[pulse-wave_4s_ease-in-out_infinite]"
                        />
                    </svg>
                    <div className="flex gap-2">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                        ))}
                    </div>
                    <style>{`
            @keyframes pulse-wave {
              0%, 100% { d: path('M0 30 Q 20 10, 40 30 T 80 30 T 120 30 T 160 30 T 200 30'); }
              50% { d: path('M0 30 Q 20 50, 40 30 T 80 30 T 120 -10 T 160 30 T 200 30'); }
            }
          `}</style>
                </div>
            </ProtocolCard>
        </div>
    );
};

export default Protocol;
