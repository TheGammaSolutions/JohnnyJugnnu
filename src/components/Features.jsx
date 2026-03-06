import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

const Shuffler = () => {
    const [items, setItems] = useState([
        { id: 1, label: "Tandori Fillet", desc: "Charred perfection." },
        { id: 2, label: "Wehshi Zinger", desc: "The local legend." },
        { id: 3, label: "Mushroom Swiss", desc: "Earthy luxury." }
    ]);

    useEffect(() => {
        const timer = setInterval(() => {
            setItems(prev => {
                const next = [...prev];
                const last = next.pop();
                next.unshift(last);
                return next;
            });
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative h-64 w-full flex items-center justify-center perspective-[1000px]">
            {items.map((item, index) => (
                <div
                    key={item.id}
                    className="absolute w-full max-w-[280px] p-6 rounded-2xl bg-slate border border-white/10 shadow-2xl transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                    style={{
                        transform: `translateY(${index * -20}px) translateZ(${index * -50}px) scale(${1 - index * 0.05})`,
                        zIndex: items.length - index,
                        opacity: 1 - index * 0.3
                    }}
                >
                    <span className="text-data text-champagne text-xs uppercase tracking-widest mb-2 block">Artifact-0{item.id}</span>
                    <h4 className="text-2xl font-bold text-ivory mb-1">{item.label}</h4>
                    <p className="text-ivory/50 text-sm">{item.desc}</p>
                </div>
            ))}
        </div>
    );
};

const Typewriter = () => {
    const [text, setText] = useState("");
    const fullText = "Atmosphere calibrated to 100% neon. Juicy levels: Critical. Flavor density: Max.";

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setText(fullText.slice(0, i));
            i++;
            if (i > fullText.length) i = 0;
        }, 50);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-obsidian/50 p-6 rounded-3xl border border-white/5 h-full flex flex-col">
            <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
                <span className="text-data text-[10px] text-ivory/40 uppercase tracking-tighter">Live Telemetry Feed</span>
            </div>
            <p className="text-data text-champagne/80 text-sm leading-relaxed border-l border-champagne/20 pl-4">
                {text}<span className="inline-block w-1.5 h-4 bg-champagne ml-1 animate-pulse" />
            </p>
        </div>
    );
};

const Scheduler = () => {
    const [activeDay, setActiveDay] = useState(null);
    const cursorRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1 });
            tl.to(cursorRef.current, { x: 40, y: 10, duration: 1.5, ease: "power2.inOut" })
                .to(cursorRef.current, { scale: 0.8, duration: 0.2 })
                .call(() => setActiveDay(2))
                .to(cursorRef.current, { scale: 1, duration: 0.2 })
                .to(cursorRef.current, { x: 120, y: 80, duration: 1.5, ease: "power2.inOut", delay: 1 })
                .to(cursorRef.current, { scale: 0.8, duration: 0.2 })
                .to(cursorRef.current, { scale: 1, duration: 0.2 })
                .call(() => setActiveDay(null))
                .to(cursorRef.current, { opacity: 0, duration: 0.5 });
        });
        return () => ctx.revert();
    }, []);

    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    return (
        <div className="relative bg-ivory p-6 rounded-3xl h-full flex flex-col justify-between overflow-hidden">
            <div className="relative z-10">
                <h4 className="text-obsidian text-xl font-black mb-4">Pick a Slot</h4>
                <div className="grid grid-cols-7 gap-1">
                    {days.map((day, i) => (
                        <div
                            key={i}
                            className={`w-8 h-8 flex items-center justify-center rounded-lg text-[10px] font-bold transition-colors ${activeDay === i ? 'bg-champagne text-obsidian' : 'bg-obsidian/5 text-obsidian/40'}`}
                        >
                            {day}
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-obsidian text-ivory text-center py-3 rounded-xl font-bold text-xs">
                CONFIRM SELECTION
            </div>

            <svg
                ref={cursorRef}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="absolute w-6 h-6 text-champagne pointer-events-none drop-shadow-xl z-20"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5" />
            </svg>
        </div>
    );
};

const Features = () => {
    return (
        <section id="features" className="py-32 px-4 bg-obsidian relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="flex flex-col gap-6">
                        <div className="h-80 bg-slate/30 rounded-[2rem] border border-white/5 flex items-center justify-center p-8 overflow-hidden">
                            <Shuffler />
                        </div>
                        <div>
                            <h3 className="text-ivory text-2xl font-bold mb-2">Diagnostic Shuffler</h3>
                            <p className="text-ivory/40 text-sm">Automated rotation of signature engineering artifacts. Real-time flavor monitoring.</p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="flex flex-col gap-6 md:translate-y-12">
                        <div className="h-80 bg-slate/30 rounded-[2rem] border border-white/5 p-8">
                            <Typewriter />
                        </div>
                        <div>
                            <h3 className="text-ivory text-2xl font-bold mb-2">Telemetry Feed</h3>
                            <p className="text-ivory/40 text-sm">Character-by-character updates from the heart of the grill. Vibe levels are critical.</p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="flex flex-col gap-6">
                        <div className="h-80 bg-slate/30 rounded-[2rem] border border-white/5 p-8">
                            <Scheduler />
                        </div>
                        <div>
                            <h3 className="text-ivory text-2xl font-bold mb-2">Protocol Scheduler</h3>
                            <p className="text-ivory/40 text-sm">Intelligent slot allocation for elite dine-in experiences. Synchronized confirmation.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
