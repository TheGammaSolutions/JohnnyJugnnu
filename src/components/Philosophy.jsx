import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Philosophy = () => {
    const textRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".reveal", {
                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top 80%",
                },
                y: 40,
                opacity: 0,
                duration: 1.2,
                stagger: 0.2,
                ease: "power3.out"
            });
        }, textRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="philosophy" className="py-40 bg-background relative overflow-hidden transition-colors" ref={textRef}>
            <div className="absolute inset-0 opacity-5 pointer-events-none grayscale dark:invert-0 invert transition-all">
                <img
                    src="https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=2070&auto=format&fit=crop"
                    className="w-full h-full object-cover"
                    alt="Culinary Texture"
                />
            </div>
            <div className="max-w-7xl mx-auto px-8 relative z-10 flex flex-col gap-8">
                <p className="reveal text-foreground/50 text-xl md:text-2xl max-w-2xl font-medium tracking-tight">
                    Most fast food focuses on: <span className="text-foreground">Mass production and industrial speed.</span>
                </p>
                <h2 className="reveal text-foreground text-5xl md:text-8xl font-black leading-tight max-w-5xl uppercase tracking-tighter">
                    We focus on: <span className="text-playfair italic text-primary">Gourmet Intimacy.</span>
                </h2>
                <div className="reveal w-24 h-1 bg-brand-brown mt-8 shadow-[0_0_20px_rgba(197,163,93,0.5)]" />
            </div>
        </section>
    );
};

export default Philosophy;
