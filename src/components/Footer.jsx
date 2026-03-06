import React from 'react';
import { Facebook, Instagram, Youtube, MapPin, Phone, MessageCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
    const { theme } = useTheme();

    return (
        <footer id="footer" className="bg-foreground text-background pt-32 pb-12 rounded-t-[4rem] transition-colors duration-500 relative z-10 overflow-hidden">
            {/* Texture Background */}
            <div className="absolute inset-0 opacity-5 pointer-events-none grayscale">
                <img
                    src="https://images.unsplash.com/photo-1550966841-3ee7adac1661?q=80&w=2070&auto=format&fit=crop"
                    className="w-full h-full object-cover"
                    alt="Texture"
                />
            </div>

            <div className="max-w-7xl mx-auto px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-3 mb-8">
                            <span className="text-primary font-black text-4xl uppercase tracking-tighter">Johnny & Jugnu</span>
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        </div>
                        <p className="text-background/50 text-xl max-w-sm leading-relaxed mb-10 font-medium italic font-playfair">
                            "Indulgence meets Precision in the heart of Lahore."
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-4 bg-background/5 rounded-full hover:bg-primary transition-all hover:text-foreground">
                                <Facebook size={22} strokeWidth={1.5} />
                            </a>
                            <a href="https://www.instagram.com/johnnyandjugnu" className="p-4 bg-background/5 rounded-full hover:bg-primary transition-all hover:text-foreground">
                                <Instagram size={22} strokeWidth={1.5} />
                            </a>
                            <a href="#" className="p-4 bg-background/5 rounded-full hover:bg-primary transition-all hover:text-foreground">
                                <Youtube size={22} strokeWidth={1.5} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h5 className="text-primary font-bold uppercase tracking-widest text-[10px] mb-10 border-b border-background/10 pb-4">The Atelier</h5>
                        <ul className="flex flex-col gap-8 text-background/60">
                            <li className="flex gap-4">
                                <MapPin size={22} className="text-primary shrink-0" strokeWidth={1.5} />
                                <span className="font-medium text-sm leading-relaxed">Phase 5, DHA & Johar Town,<br />Lahore, Pakistan</span>
                            </li>
                            <li className="flex gap-4">
                                <Phone size={22} className="text-primary shrink-0" strokeWidth={1.5} />
                                <span className="font-data font-bold">0300-1234567</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h5 className="text-primary font-bold uppercase tracking-widest text-[10px] mb-10 border-b border-background/10 pb-4">Open Logs</h5>
                        <ul className="flex flex-col gap-4 text-background/60 text-sm font-data">
                            <li className="flex justify-between border-b border-background/5 pb-2"><span>MON-THU</span> <span className="text-background font-bold uppercase">12:00 - 01:00</span></li>
                            <li className="flex justify-between border-b border-background/5 pb-2"><span>FRI-SAT</span> <span className="text-background font-bold uppercase">12:00 - 03:00</span></li>
                            <li className="flex justify-between border-b border-background/5 pb-2"><span>SUNDAY</span> <span className="text-background font-bold uppercase">13:00 - 02:00</span></li>
                        </ul>
                    </div>
                </div>

                {/* Map Section with Custom Highlight */}
                <div className="relative w-full h-96 rounded-[3rem] overflow-hidden border border-background/10 group mb-24">
                    <div className="absolute top-8 left-8 z-10 bg-background/10 backdrop-blur-xl border border-background/10 p-4 rounded-2xl md:max-w-xs animate-in slide-in-from-left-4">
                        <h4 className="text-background font-black uppercase text-xs tracking-widest mb-1">Current Coordinates</h4>
                        <p className="text-primary font-data text-xs mb-2">31.4815° N, 74.2691° E</p>
                        <p className="text-background/40 text-[10px] leading-tight font-medium">Precision sear active at this location. Visit the Atelier for visceral indulgence.</p>
                    </div>

                    {/* Invert Map for Dark Mode only */}
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.5515328842!2d74.2691456!3d31.4815418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391903db8a49c4f1%3A0xc6a823e20601f054!2sJohnny%20%26%20Jugnu!5e0!3m2!1sen!2s!4v1709695000000!5m2!1sen!2s"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"
                        className={`w-full h-full transition-all duration-1000 ${theme === 'dark' ? 'grayscale invert brightness-75 contrast-125' : 'grayscale-0'}`}
                    />
                </div>

                <div className="pt-12 border-t border-background/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-background/20 text-data text-[10px] uppercase font-bold tracking-[0.2em]">
                        © 2024 Johnny & Jugnu | Digital Manifest v2.4.1
                    </p>
                    <div className="flex gap-12 text-data text-[10px] uppercase font-bold tracking-[0.2em] text-background/20 items-center">
                        <a href="#admin" className="text-primary/40 hover:text-primary transition-colors border border-primary/20 px-3 py-1 rounded-full">The Chef</a>
                        <a href="#" className="hover:text-primary transition-colors">Privacy_Log</a>
                        <a href="#" className="hover:text-primary transition-colors">Terms_of_Service</a>
                    </div>
                </div>
            </div>

            {/* Floating Interaction Artifact */}
            <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-12 right-12 bg-brand-brown text-foreground p-6 rounded-full shadow-[0_20px_60px_-15px_rgba(197,163,93,0.5)] hover:scale-110 active:scale-95 transition-all z-[100] group flex items-center justify-center backdrop-blur-3xl animate-bounce"
            >
                <div className="absolute -inset-2 bg-primary/20 rounded-full animate-ping pointer-events-none" />
                <MessageCircle size={28} strokeWidth={2.5} />
                <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap font-black uppercase tracking-widest text-[10px] ml-0 group-hover:ml-4">Initiate Chat</span>
            </a>
        </footer>
    );
};

export default Footer;
