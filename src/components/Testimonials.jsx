import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Zeeshan Khalid",
        role: "Local Guide",
        text: "The Wehshi Zinger is actually legendary. No other place in Lahore gets the crunch and the sauce ratio this perfect.",
        rating: 5
    },
    {
        name: "Ayesha Khan",
        role: "Food Blogger",
        text: "Love the new ambiance at the Johar Town branch. It feels premium but the prices are still super honest. Highly recommend!",
        rating: 5
    },
    {
        name: "Hamza Ahmed",
        role: "Regular Customer",
        text: "Best mushroom swiss in the city. Fast service even when it's packed. Constant quality every single time.",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="py-32 bg-foreground/5 transition-colors">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-20">
                    <span className="text-primary font-black uppercase tracking-[0.3em] text-xs">Customer Experiences</span>
                    <h2 className="text-foreground text-5xl md:text-7xl font-black tracking-tighter uppercase mt-4">What the <span className="text-playfair italic text-primary">City</span> Says</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <div key={i} className="bg-card p-10 rounded-[3rem] border border-foreground/5 relative flex flex-col justify-between">
                            <Quote className="absolute top-8 right-8 text-primary/10" size={60} />

                            <div>
                                <div className="flex gap-1 mb-6">
                                    {[...Array(t.rating)].map((_, i) => (
                                        <Star key={i} size={16} className="fill-primary text-primary" />
                                    ))}
                                </div>
                                <p className="text-foreground/70 text-lg leading-relaxed mb-8 italic">"{t.text}"</p>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                                    {t.name[0]}
                                </div>
                                <div>
                                    <h4 className="text-foreground font-black uppercase tracking-tight text-sm">{t.name}</h4>
                                    <p className="text-foreground/40 text-[10px] font-bold uppercase tracking-widest">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
