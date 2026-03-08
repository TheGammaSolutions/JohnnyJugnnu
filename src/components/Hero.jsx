import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useTheme } from '../context/ThemeContext';

const Hero = () => {
    const containerRef = useRef(null);
    const { theme } = useTheme();

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".hero-reveal", {
                y: 60,
                opacity: 0,
                duration: 1.4,
                ease: "power4.out",
                stagger: 0.15
            });

            gsap.from(".hero-img", {
                scale: 1.15,
                opacity: 0,
                duration: 2.5,
                ease: "power2.out"
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative min-h-[100dvh] w-full flex items-end overflow-hidden pt-32 pb-10 transition-colors duration-500"
        >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2070&auto=format&fit=crop"
                    alt="Johnny & Jugnu Gourmet Burger"
                    className="hero-img w-full h-full object-cover scale-105"
                />
                {/* Dynamic Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent transition-colors duration-500" />
                <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-transparent transition-colors duration-500" />
            </div>

            {/* Content Area */}
            <div className="relative z-10 w-full max-w-7xl px-4 sm:px-8 pb-12 md:pb-32">
                <div className="flex flex-col items-start gap-4">
                    <div className="hero-reveal flex items-center gap-3 bg-brand-brown/10 border border-brand-brown/20 px-4 py-2 rounded-full mb-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-brown animate-pulse" />
                        <span className="text-data text-[10px] text-brand-brown uppercase tracking-[0.3em] font-bold">Culinary Atelier | Lahore</span>
                    </div>

                    <h1 className="hero-reveal flex flex-col leading-[0.9] sm:leading-[0.9] text-foreground transition-colors duration-500 max-w-full">
                        <span className="text-[13vw] sm:text-[14vw] md:text-[7vw] font-black tracking-tighter uppercase whitespace-normal sm:whitespace-nowrap pb-2 md:pb-4 leading-[0.95] sm:leading-none">
                            Indulgence meets
                        </span>
                        <span className="text-[18vw] sm:text-[18vw] md:text-[11vw] font-playfair italic text-brand-brown mt-2 sm:mt-2 md:-mt-[2vw]">
                            Precision.
                        </span>
                    </h1>

                    <p className="hero-reveal text-foreground/60 text-base md:text-xl max-w-xl mt-8 font-medium leading-relaxed transition-colors duration-500">
                        Crafting soul-stirring beef architecture within a luxury sanctuary. Where every sear is a protocol and every bite is a absolute masterpiece.
                    </p>

                    <div className="hero-reveal flex flex-wrap gap-6 mt-10">
                        <a
                            href="#menu"
                            className="bg-brand-brown text-ivory dark:text-obsidian px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs magnetic-btn shadow-2xl hover:shadow-brand-brown/30 transition-all"
                        >
                            See the Manifest
                        </a>
                        <button className="bg-transparent border border-foreground/20 text-foreground px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs magnetic-btn hover:bg-foreground hover:text-background transition-all">
                            Book a Slot
                        </button>
                    </div>
                </div>
            </div>

            {/* Side HUD Element */}
            <div className="absolute right-12 bottom-32 hidden xl:flex flex-col items-end gap-2 hero-reveal">
                <span className="text-data text-[10px] text-primary uppercase tracking-[0.2em] opacity-40">System Status</span>
                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <p className="text-data text-[10px] text-foreground/60">GRILL_TEMP</p>
                        <p className="text-data text-xl font-bold text-foreground">375°F</p>
                    </div>
                    <div className="w-[2px] h-10 bg-primary/20" />
                    <div className="text-right">
                        <p className="text-data text-[10px] text-foreground/60">HUMIDITY</p>
                        <p className="text-data text-xl font-bold text-foreground">12%</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
