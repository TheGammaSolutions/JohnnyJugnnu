import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase';
import {
    collection,
    onSnapshot,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    setDoc,
    query,
    orderBy
} from 'firebase/firestore';

const MenuContext = createContext();

const initialMenu = [
    // Burgers
    { name: "Tandori Fillet", price: 690, desc: "The OG. Charcoal-grilled chicken fillet with Jugnu signature heat.", category: "Burger" },
    { name: "Wehshi Zinger", price: 750, desc: "Oversized, double-breaded crispy fillet. Pure volume, absolute juice.", category: "Burger" },
    { name: "Mushroom Swiss", price: 920, desc: "Smashed beef patty, sautéed balsamic mushrooms, melted swiss.", category: "Burger" },
    { name: "Juicy Lucy", price: 880, desc: "Cheese-stuffed beef patty. Warning: Molten core.", category: "Burger" },
    { name: "Classic Beef", price: 720, desc: "Simple, honest, perfectly calibrated beef engineering.", category: "Burger" },

    // Wraps
    { name: "Tandori Wrap", price: 580, desc: "Charred chicken, pickles, and signature white sauce in a soft tortilla.", category: "Wrap" },
    { name: "Crispy Roll", price: 540, desc: "Zinger strips rolled with spicy garlic mayo and crunch.", category: "Wrap" },
    { name: "Tortilla Pivot", price: 610, desc: "A fusion wrap with black beans, corn, and spicy lime sauce.", category: "Wrap" },

    // Sides
    { name: "Fries with Cheese", price: 450, desc: "Hand-cut kinetic fries drowned in our signature liquid gold.", category: "Side" },
    { name: "Nugget Artifacts", price: 420, desc: "6 pieces of high-density poultry crunch.", category: "Side" },
    { name: "Garlic Mayo Dip", price: 90, desc: "The legendary lubricant for your artifacts.", category: "Side" },

    // Drinks
    { name: "Mint Lemonade", price: 220, desc: "Palate reset with fresh mint and citrus fusion.", category: "Drink" },
    { name: "Neon Slush", price: 280, desc: "Electric berry infusion served at sub-zero temperatures.", category: "Drink" },
    { name: "Gourmet Shake", price: 450, desc: "High-viscosity Belgian chocolate or French vanilla.", category: "Drink" },
];

export const MenuProvider = ({ children }) => {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Listen for real-time updates from Firestore
        const q = query(collection(db, "menu_items"), orderBy("category"));

        let isFirstFetch = true;

        const unsubscribe = onSnapshot(q, async (snapshot) => {
            const items = [];
            snapshot.forEach((doc) => {
                items.push({ ...doc.data(), id: doc.id });
            });

            if (isFirstFetch) {
                isFirstFetch = false;
                // If Firestore is empty on the very first load, try to populate it
                if (items.length === 0) {
                    console.log("Firestore empty. Attempting auto-population...");
                    await populateInitialMenu();
                    // populateInitialMenu doesn't need to set loading=false 
                    // because the next snapshot will trigger once the data is written
                } else {
                    setMenuItems(items);
                    setLoading(false);
                }
            } else {
                // For all subsequent updates
                setMenuItems(items);
                setLoading(false);
            }
        }, (error) => {
            console.error("Firestore Error:", error);
            // Fallback to local data if firestore fails
            if (isFirstFetch) {
                setMenuItems(initialMenu);
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    const populateInitialMenu = async () => {
        try {
            const colRef = collection(db, "menu_items");
            // Use sequential adds for simplicity in first-run
            for (const item of initialMenu) {
                await addDoc(colRef, item);
            }
            console.log("Population complete.");
        } catch (error) {
            console.error("Error populating menu:", error);
            // If population fails (rules/missing DB), still stop loading
            setMenuItems(initialMenu);
            setLoading(false);
        }
    };

    const addMenuItem = async (item) => {
        try {
            await addDoc(collection(db, "menu_items"), item);
        } catch (error) {
            console.error("Error adding item:", error);
        }
    };

    const updateMenuItem = async (id, updatedFields) => {
        try {
            const itemRef = doc(db, "menu_items", id);
            await updateDoc(itemRef, updatedFields);
        } catch (error) {
            console.error("Error updating item:", error);
        }
    };

    const deleteMenuItem = async (id) => {
        try {
            await deleteDoc(doc(db, "menu_items", id));
        } catch (error) {
            console.error("Error deleting item:", error);
        }
    };

    return (
        <MenuContext.Provider value={{ menuItems, addMenuItem, updateMenuItem, deleteMenuItem, loading }}>
            {children}
        </MenuContext.Provider>
    );
};

export const useMenu = () => useContext(MenuContext);
