import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabase';

const MenuContext = createContext();

const initialMenu = [
    // Burgers
    { name: "Tandori Fillet", price: 690, description: "The OG. Charcoal-grilled chicken fillet with Jugnu signature heat.", category: "Burger" },
    { name: "Wehshi Zinger", price: 750, description: "Oversized, double-breaded crispy fillet. Pure volume, absolute juice.", category: "Burger" },
    { name: "Mushroom Swiss", price: 920, description: "Smashed beef patty, sautéed balsamic mushrooms, melted swiss.", category: "Burger" },
    { name: "Juicy Lucy", price: 880, description: "Cheese-stuffed beef patty. Warning: Molten core.", category: "Burger" },
    { name: "Classic Beef", price: 720, description: "Simple, honest, perfectly calibrated beef engineering.", category: "Burger" },

    // Wraps
    { name: "Tandori Wrap", price: 580, description: "Charred chicken, pickles, and signature white sauce in a soft tortilla.", category: "Wrap" },
    { name: "Crispy Roll", price: 540, description: "Zinger strips rolled with spicy garlic mayo and crunch.", category: "Wrap" },
    { name: "Tortilla Pivot", price: 610, description: "A fusion wrap with black beans, corn, and spicy lime sauce.", category: "Wrap" },

    // Sides
    { name: "Fries with Cheese", price: 450, description: "Hand-cut kinetic fries drowned in our signature liquid gold.", category: "Side" },
    { name: "Nugget Artifacts", price: 420, description: "6 pieces of high-density poultry crunch.", category: "Side" },
    { name: "Garlic Mayo Dip", price: 90, description: "The legendary lubricant for your artifacts.", category: "Side" },

    // Drinks
    { name: "Mint Lemonade", price: 220, description: "Palate reset with fresh mint and citrus fusion.", category: "Drink" },
    { name: "Neon Slush", price: 280, description: "Electric berry infusion served at sub-zero temperatures.", category: "Drink" },
    { name: "Gourmet Shake", price: 450, description: "High-viscosity Belgian chocolate or French vanilla.", category: "Drink" },
];

export const MenuProvider = ({ children }) => {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMenu = async () => {
        const { data, error } = await supabase
            .from('menu_items')
            .select('*')
            .order('category', { ascending: true });

        if (error) {
            console.error('Error fetching menu:', error);
            setMenuItems(initialMenu);
            setLoading(false);
        } else if (data.length === 0) {
            console.log('Database empty, populating...');
            await populateInitialMenu();
        } else {
            setMenuItems(data);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMenu();

        // Listen for real-time changes
        const channel = supabase
            .channel('public:menu_items')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'menu_items' }, () => {
                fetchMenu();
            })
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, []);

    const populateInitialMenu = async () => {
        try {
            const { error } = await supabase
                .from('menu_items')
                .insert(initialMenu);

            if (error) throw error;
            console.log('Population complete.');
            fetchMenu();
        } catch (error) {
            console.error("Error populating menu:", error);
            setMenuItems(initialMenu);
            setLoading(false);
        }
    };

    const addMenuItem = async (item) => {
        try {
            const { error } = await supabase
                .from('menu_items')
                .insert([item]);
            if (error) throw error;
        } catch (error) {
            console.error("Error adding item:", error);
        }
    };

    const updateMenuItem = async (id, updatedFields) => {
        try {
            const { error } = await supabase
                .from('menu_items')
                .update(updatedFields)
                .eq('id', id);
            if (error) throw error;
        } catch (error) {
            console.error("Error updating item:", error);
        }
    };

    const deleteMenuItem = async (id) => {
        try {
            const { error } = await supabase
                .from('menu_items')
                .delete()
                .eq('id', id);
            if (error) throw error;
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
