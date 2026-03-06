import React, { useState } from 'react';
import { Calendar, Users, Clock, Send, CheckCircle } from 'lucide-react';

const Booking = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({ name: '', phone: '', guests: '2', date: '', time: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        // Simulate booking process
    };

    if (isSubmitted) {
        return (
            <div className="flex flex-col items-center justify-center p-12 text-center animate-in zoom-in-50 duration-500">
                <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-8">
                    <CheckCircle size={60} />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-4 text-foreground">Requested Confirmed!</h3>
                <p className="text-foreground/40 max-w-sm mb-8 font-medium">We've received your booking request for {formData.guests} people. You'll receive a confirmation call shortly.</p>
                <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-primary font-bold uppercase tracking-widest text-sm hover:underline"
                >
                    Book another slot
                </button>
            </div>
        );
    }

    return (
        <div className="bg-card p-8 md:p-12 rounded-[3.5rem] border border-foreground/5 shadow-2xl">
            <div className="mb-10 text-center">
                <h3 className="text-3xl font-black uppercase tracking-tighter text-foreground mb-2">Book a Table</h3>
                <p className="text-foreground/40 font-bold uppercase text-[10px] tracking-[0.2em]">Secure your spot in the flavor sanctuary</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label className="block text-[10px] uppercase font-bold tracking-widest text-foreground/40 mb-3 ml-2">Full Name</label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            className="w-full bg-foreground/5 dark:bg-white/5 border border-foreground/10 px-8 py-5 rounded-3xl outline-none focus:border-brand-brown transition-all text-foreground font-bold font-data"
                            required
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-[10px] uppercase font-bold tracking-widest text-foreground/40 mb-3 ml-2">Phone Number</label>
                        <input
                            type="tel"
                            placeholder="+92 300 1234567"
                            className="w-full bg-foreground/5 dark:bg-white/5 border border-foreground/10 px-8 py-5 rounded-3xl outline-none focus:border-brand-brown transition-all text-foreground font-bold font-data"
                            required
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label className="block text-[10px] uppercase font-bold tracking-widest text-foreground/40 mb-3 ml-2">Reservation Date</label>
                        <div className="relative">
                            <Calendar size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-primary" />
                            <input
                                type="date"
                                className="w-full bg-foreground/5 dark:bg-white/5 border border-foreground/10 pl-14 pr-6 py-5 rounded-3xl outline-none focus:border-brand-brown transition-all text-foreground font-bold font-data"
                                required
                                onChange={e => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-[10px] uppercase font-bold tracking-widest text-foreground/40 mb-3 ml-2">Number of Guests</label>
                        <div className="relative">
                            <Users size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-primary" />
                            <select
                                className="w-full bg-foreground/5 dark:bg-white/5 border border-foreground/10 pl-14 pr-6 py-5 rounded-3xl outline-none focus:border-brand-brown transition-all text-foreground font-bold appearance-none font-data cursor-pointer"
                                required
                                onChange={e => setFormData({ ...formData, guests: e.target.value })}
                            >
                                <option value="2">2 Persons</option>
                                <option value="3">3 Persons</option>
                                <option value="4">4 Persons</option>
                                <option value="5">5 Persons</option>
                                <option value="6+">6+ Persons</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    <div>
                        <label className="block text-[10px] uppercase font-bold tracking-widest text-foreground/40 mb-3 ml-2">Preferred Slot</label>
                        <div className="relative">
                            <Clock size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-primary" />
                            <input
                                type="time"
                                className="w-full bg-foreground/5 dark:bg-white/5 border border-foreground/10 pl-14 pr-6 py-5 rounded-3xl outline-none focus:border-brand-brown transition-all text-foreground font-bold font-data"
                                required
                                onChange={e => setFormData({ ...formData, time: e.target.value })}
                            />
                        </div>
                    </div>
                </div>

                <button className="bg-brand-brown text-white dark:text-obsidian py-5 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl hover:shadow-brand-brown/20 transition-all flex items-center justify-center gap-3 mt-4">
                    <Send size={18} /> Request Confirmation
                </button>
            </form>
        </div>
    );
};

export default Booking;
