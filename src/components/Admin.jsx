import React, { useState } from 'react';
import { useMenu } from '../context/MenuContext';
import { Plus, Trash2, Edit2, Check, X, Shield, Lock } from 'lucide-react';

const Admin = () => {
    const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem, loading } = useMenu();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState("");
    const [isAdding, setIsAdding] = useState(false);

    const [email, setEmail] = useState("");
    const [newItem, setNewItem] = useState({ name: '', price: '', category: 'Burger', description: '' });
    const [editingId, setEditingId] = useState(null);

    const handleLogin = (e) => {
        e.preventDefault();
        if (email.toLowerCase() === "iamthechef@johnnyjugnu.com" && password === "Johnny'sKitchen") {
            setIsAuthenticated(true);
        } else {
            alert("Access Denied: Security Breach Detected.");
        }
    };

    const handleAdd = (e) => {
        e.preventDefault();
        addMenuItem(newItem);
        setNewItem({ name: '', price: '', category: 'Burger', desc: '' });
        setIsAdding(false);
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background px-4 overflow-hidden relative transition-colors duration-500">
                {/* Security Grid Mask */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, var(--color-primary) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

                <div className="w-full max-w-lg p-12 bg-card/20 backdrop-blur-3xl rounded-[3rem] border border-primary/10 shadow-2xl relative z-10 text-center">
                    <div className="mb-10">
                        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-primary/20 text-primary">
                            <Lock size={40} />
                        </div>
                        <h2 className="text-3xl font-black text-foreground uppercase tracking-tighter mb-2">Security Manifest</h2>
                        <p className="text-foreground/30 text-xs font-data uppercase tracking-[0.3em]">Authorized Personnel Only</p>
                    </div>

                    <form onSubmit={handleLogin} className="flex flex-col gap-4">
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="CHEF@IDENTIFIER"
                                className="w-full bg-foreground/5 border border-foreground/10 text-primary px-8 py-5 rounded-2xl outline-none focus:border-primary/40 transition-all text-center font-data uppercase tracking-widest text-sm mb-2"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <input
                                type="password"
                                placeholder="ACCESS KEY"
                                className="w-full bg-foreground/5 border border-foreground/10 text-primary px-8 py-5 rounded-2xl outline-none focus:border-primary/40 transition-all text-center font-data tracking-[0.5em] text-lg"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button className="bg-primary text-background py-5 rounded-2xl font-black uppercase tracking-[0.2em] magnetic-btn shadow-2xl shadow-primary/20 mt-4">
                            Unlock Terminal
                        </button>
                    </form>

                    <p className="mt-8 text-[10px] text-foreground/20 font-data uppercase tracking-widest">System_Authenticated_v2.4</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background pt-32 pb-20 px-4 md:px-8 text-foreground relative transition-colors duration-500">
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, var(--color-primary) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16 border-b border-foreground/10 pb-12">
                    <div>
                        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-foreground">Command Center</h1>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <p className="text-primary font-data font-bold uppercase text-[10px] tracking-[0.4em]">Price & Artifact Controller Active</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsAdding(true)}
                        className="flex items-center gap-3 bg-primary text-background px-8 py-4 rounded-full font-black uppercase tracking-widest text-[10px] magnetic-btn shadow-lg shadow-primary/20"
                    >
                        <Plus size={16} /> New Artifact
                    </button>
                </div>

                {/* Add Items Form */}
                {isAdding && (
                    <div className="mb-12 p-10 bg-card/40 backdrop-blur-3xl rounded-[3rem] border border-primary/20 animate-in fade-in slide-in-from-top-6 duration-700">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-black uppercase tracking-widest text-foreground">Register New Flavor</h3>
                            <button
                                onClick={() => setIsAdding(false)}
                                className="p-2 hover:rotate-90 transition-transform text-foreground/40 hover:text-foreground"
                            >
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] font-data text-primary/60 uppercase">Item Name</label>
                                <input
                                    className="bg-foreground/5 border border-foreground/10 px-6 py-4 rounded-xl outline-none focus:border-primary/40 transition-all font-bold text-foreground"
                                    value={newItem.name}
                                    onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] font-data text-primary/60 uppercase">Price (PKR)</label>
                                <input
                                    type="number"
                                    className="bg-foreground/5 border border-foreground/10 px-6 py-4 rounded-xl outline-none focus:border-primary/40 transition-all font-bold text-foreground"
                                    value={newItem.price}
                                    onChange={e => setNewItem({ ...newItem, price: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] font-data text-primary/60 uppercase">Category</label>
                                <select
                                    className="bg-foreground/5 border border-foreground/10 px-6 py-4 rounded-xl outline-none focus:border-primary/40 transition-all font-bold appearance-none text-foreground"
                                    value={newItem.category}
                                    onChange={e => setNewItem({ ...newItem, category: e.target.value })}
                                >
                                    <option className="bg-background">Burger</option>
                                    <option className="bg-background">Wrap</option>
                                    <option className="bg-background">Side</option>
                                    <option className="bg-background">Drink</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] font-data text-primary/60 uppercase">Manifest Description</label>
                                <input
                                    className="bg-foreground/5 border border-foreground/10 px-6 py-4 rounded-xl outline-none focus:border-primary/40 transition-all font-bold text-foreground"
                                    value={newItem.description}
                                    onChange={e => setNewItem({ ...newItem, description: e.target.value })}
                                    required
                                />
                            </div>
                            <button className="md:col-span-2 bg-primary text-background py-5 rounded-2xl font-black uppercase tracking-widest text-xs mt-4 magnetic-btn shadow-xl shadow-primary/20">
                                Commit to Database
                            </button>
                        </form>
                    </div>
                )}

                {/* Items List */}
                <div className="grid gap-6">
                    {loading ? (
                        <div className="py-20 flex flex-col items-center justify-center opacity-50">
                            <div className="w-10 h-10 border-2 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
                            <p className="font-data text-[10px] uppercase tracking-widest">Querying Cloud Database...</p>
                        </div>
                    ) : (
                        menuItems.map(item => (
                            <div key={item.id} className="bg-card/30 hover:bg-card/50 p-8 rounded-[2.5rem] border border-foreground/5 flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-500 backdrop-blur-sm">
                                <div className="flex flex-col gap-2 flex-grow">
                                    {editingId === item.id ? (
                                        <div className="flex flex-col gap-4">
                                            <input
                                                className="bg-foreground/5 border border-primary/40 px-4 py-2 rounded-xl text-foreground font-bold"
                                                value={item.name}
                                                onChange={e => updateMenuItem(item.id, { name: e.target.value })}
                                            />
                                            <input
                                                type="number"
                                                className="bg-foreground/5 border border-primary/40 px-4 py-2 rounded-xl text-primary font-bold"
                                                value={item.price}
                                                onChange={e => updateMenuItem(item.id, { price: e.target.value })}
                                            />
                                        </div>
                                    ) : (
                                        <div>
                                            <span className="text-data text-primary text-[10px] uppercase tracking-[0.2em] block mb-2 opacity-50">{item.category}</span>
                                            <h4 className="text-2xl font-black uppercase tracking-tighter text-foreground">{item.name}</h4>
                                            <p className="text-primary font-data font-bold text-lg">Rs. {item.price}</p>
                                            <p className="text-foreground/40 text-sm mt-1">{item.description}</p>
                                        </div>
                                    )}
                                </div>
                                <div className="flex items-center gap-4">
                                    {editingId === item.id ? (
                                        <button onClick={() => setEditingId(null)} className="p-4 bg-green-500/10 text-green-500 rounded-full hover:bg-green-500 transition-all hover:text-white border border-green-500/20">
                                            <Check size={20} />
                                        </button>
                                    ) : (
                                        <button onClick={() => setEditingId(item.id)} className="p-4 bg-foreground/5 rounded-full hover:bg-primary transition-all hover:text-background border border-foreground/5">
                                            <Edit2 size={20} />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => deleteMenuItem(item.id)}
                                        className="p-4 bg-red-500/10 text-red-500 rounded-full hover:bg-red-500 transition-all hover:text-white border border-red-500/20"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
            {/* Theme Toggle in Admin */}
            <div className="fixed bottom-8 right-8 z-[100] md:hidden">
                {/* Re-using the navbar pattern if needed, or just relying on global theme */}
            </div>
        </div>
    );
};

export default Admin;
