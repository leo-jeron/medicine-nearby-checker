import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const savedCart = localStorage.getItem('medicineCart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (err) {
            console.error("Failed to parse cart from localStorage:", err);
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('medicineCart', JSON.stringify(cartItems));
        } catch (err) {
            console.error("Failed to save cart to localStorage:", err);
        }
    }, [cartItems]);

    const addToCart = (newItem) => {
        setCartItems(prevItems => {
            // Normalize item structure to ensure top-level properties exist
            const normalizedItem = {
                ...newItem,
                id: newItem.id || (newItem.medicine?._id + (newItem.pharmacy?._id || '')),
                name: newItem.name || newItem.medicine?.name,
                brand: newItem.brand || newItem.medicine?.brand,
                image: newItem.image || newItem.medicine?.image_url,
                type: newItem.type || "Medicine"
            };

            const existingItemIndex = prevItems.findIndex(item => item.id === normalizedItem.id);

            if (existingItemIndex > -1) {
                return prevItems.map((item, idx) =>
                    idx === existingItemIndex
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [...prevItems, { ...normalizedItem, quantity: 1 }];
            }
        });
    };

    const removeFromCart = (medicineId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== medicineId));
    };

    const updateQuantity = (medicineId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(medicineId);
            return;
        }
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.id === medicineId
                    ? { ...item, quantity: newQuantity }
                    : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => {
            let price = item.price;
            if (typeof price === 'string') {
                price = parseFloat(price.replace('₹', '').replace(',', ''));
            } else if (typeof price === 'number') {
                // already a number
            } else {
                price = 0;
            }
            return total + (price * item.quantity);
        }, 0);
    };

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    };

    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};
