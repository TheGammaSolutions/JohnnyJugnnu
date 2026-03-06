import React from 'react';
import { useMenu } from '../context/MenuContext';

const MenuItem = ({ name, price, description, category }) => (
    <div className="group bg-card p-10 rounded-[3rem] border border-foreground/5 shadow-sm hover:shadow-2xl transition-all duration-700 hover:-translate-y-4 hover:bg-foreground hover:text-background relative overflow-hidden">
        {/* Magnetic Backdrop Grid */}
        <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.05] pointer-events-none transition-opacity" style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

        <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-10">
                <span className="text-data text-brand-brown text-[10px] uppercase tracking-[0.3em] font-bold border border-brand-brown/20 px-3 py-1.5 rounded-full transition-all group-hover:border-white group-hover:bg-white group-hover:text-foreground">
                    {category}
                </span>
                <div className="flex flex-col items-end">
                    <span className="text-foreground dark:text-ivory group-hover:text-white font-data text-2xl font-black tracking-tighter transition-colors">PKR {price}</span>
                    <div className="w-8 h-0.5 bg-brand-brown group-hover:bg-white mt-1 transition-colors" />
                </div>
            </div>

            <h4 className="text-foreground dark:text-ivory text-3xl font-black group-hover:text-brand-brown transition-colors mb-4 uppercase tracking-tighter leading-none">{name}</h4>
            <p className="text-foreground/40 dark:text-ivory/40 group-hover:text-background/60 text-sm leading-relaxed transition-colors flex-grow font-medium">{description}</p>

            <div className="mt-8 pt-8 border-t border-foreground/5 group-hover:border-background/10 transition-colors">
                <button className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-brown group-hover:text-background transition-colors flex items-center gap-2">
                    Detail Artifact <span className="text-xl">→</span>
                </button>
            </div>
        </div>
    </div>
);

const Menu = () => {
    const { menuItems, loading } = useMenu();

    const categories = ["Burger", "Wrap", "Side", "Drink"];

    if (loading) {
        return (
            <section id="menu" className="py-40 bg-background flex flex-col items-center justify-center min-h-[50vh]">
                <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-8" />
                <p className="text-primary font-black uppercase tracking-[0.5em] text-[10px] animate-pulse">Syncing Manifest...</p>
            </section>
        );
    }

    return (
        <section id="menu" className="py-40 bg-background transition-colors duration-500 overflow-hidden">
            <div className="max-w-7xl mx-auto px-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-24 md:mb-32">
                    <div className="max-w-2xl">
                        <span className="text-primary font-black uppercase tracking-[0.5em] text-[10px] block mb-4">Official Release v2.4</span>
                        <h2 className="text-foreground text-5xl md:text-[8vw] font-black tracking-tighter uppercase mb-6 leading-none">
                            The <span className="text-playfair italic text-primary">Manifest.</span>
                        </h2>
                        <p className="text-foreground/40 text-lg md:text-xl font-medium max-w-lg">Calibrated for Lahore's most soul-stirring explorers. Where fast food meets architectural sanctuary.</p>
                    </div>
                    <div className="flex flex-col items-end gap-2 group cursor-pointer">
                        <span className="text-data text-[10px] text-foreground/20 group-hover:text-primary transition-colors">FILTER_ALL_PROTOCOLS</span>
                        <div className="w-40 h-1 bg-foreground/5 group-hover:bg-primary transition-colors overflow-hidden rounded-full">
                            <div className="w-1/2 h-full bg-primary animate-[shimmer_2s_infinite]" />
                        </div>
                    </div>
                </div>

                {categories.map(cat => {
                    const items = menuItems.filter(item => item.category === cat);
                    if (items.length === 0) return null;

                    return (
                        <div key={cat} className="mb-32 last:mb-0">
                            <div className="flex items-center gap-6 mb-16">
                                <h3 className="text-foreground font-black uppercase tracking-[0.3em] text-xl whitespace-nowrap">{cat}s</h3>
                                <div className="flex-grow h-[1px] bg-foreground/10" />
                                <span className="text-data text-[10px] text-primary font-bold">COUNT_{items.length < 10 ? `0${items.length}` : items.length}</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                                {items.map((item) => <MenuItem key={item.id} {...item} />)}
                            </div>
                        </div>
                    );
                })}

                <div className="mt-40 text-center relative">
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-foreground/5 -z-10" />
                    <button className="bg-background border-2 border-primary text-primary px-16 py-6 rounded-full font-black uppercase tracking-[0.3em] text-[10px] magnetic-btn hover:bg-primary hover:text-background transition-all shadow-2xl inline-block">
                        See Full Archive
                    </button>
                    <p className="text-foreground/20 text-[10px] font-data mt-8 uppercase tracking-widest">Pricing Subject to Global Maillard Variance</p>
                </div>
            </div>

            <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%) }
          100% { transform: translateX(200%) }
        }
      `}</style>
        </section>
    );
};

export default Menu;
