import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

const MedicineDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [medicine, setMedicine] = useState(null);
    const [stocks, setStocks] = useState([]);
    const [alternatives, setAlternatives] = useState([]);
    const [loading, setLoading] = useState(true);
    const [addedToCart, setAddedToCart] = useState({});

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // Fetch Medicine Details
                const medRes = await fetch(`http://localhost:5000/api/medicines/${id}`);
                const medData = await medRes.json();
                setMedicine(medData);

                // Fetch Stock
                const stockRes = await fetch(`http://localhost:5000/api/stock/medicine/${id}`);
                const stockData = await stockRes.json();
                setStocks(stockData);

                // Fetch Alternatives
                const altRes = await fetch(`http://localhost:5000/api/medicines/${id}/alternatives`);
                const altData = await altRes.json();
                setAlternatives(altData);

            } catch (error) {
                console.error("Error fetching details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const addToCart = (stock) => {
        // Get existing cart from localStorage
        const existingCart = JSON.parse(localStorage.getItem('medicineCart') || '[]');

        // Check if this medicine from this pharmacy already exists
        const existingItemIndex = existingCart.findIndex(
            item => item.medicine._id === stock.medicine._id && item.pharmacy._id === stock.pharmacy._id
        );

        if (existingItemIndex > -1) {
            // Update quantity
            existingCart[existingItemIndex].quantity += 1;
        } else {
            // Add new item
            existingCart.push({
                medicine: medicine,
                pharmacy: stock.pharmacy,
                price: stock.price,
                quantity: 1
            });
        }

        // Save to localStorage
        localStorage.setItem('medicineCart', JSON.stringify(existingCart));

        // Show feedback
        setAddedToCart(prev => ({ ...prev, [stock._id]: true }));
        setTimeout(() => {
            setAddedToCart(prev => ({ ...prev, [stock._id]: false }));
        }, 2000);
    };

    const goToCart = () => {
        navigate('/cart');
    };

    if (loading) return <div className="container mx-auto px-4 py-8 text-center">Loading...</div>;
    if (!medicine) return <div className="container mx-auto px-4 py-8 text-center">Medicine not found</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Medicine Header */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 mb-8 flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-1/3 h-64 bg-gradient-to-br from-blue-50 to-sky-50 rounded-xl flex items-center justify-center relative overflow-hidden">
                    {medicine.image_url ? (
                        <img
                            src={medicine.image_url}
                            alt={medicine.name}
                            className="w-48 h-48 object-contain"
                        />
                    ) : (
                        <div className="text-6xl">💊</div>
                    )}
                </div>
                <div className="flex-1">
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">{medicine.name}</h1>
                    <p className="text-slate-500 mb-4 text-lg">{medicine.brand} • {medicine.salt_composition}</p>
                    <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg inline-block text-sm font-semibold mb-6">
                        {medicine.description}
                    </div>

                    <h3 className="font-bold text-slate-800 text-lg mb-4">Availability ({stocks.filter(s => s.quantity > 0).length} stores)</h3>
                    <div className="space-y-3">
                        {stocks.length === 0 ? (
                            <p className="text-red-500">Out of Stock everywhere.</p>
                        ) : (
                            stocks.map(stock => (
                                <div key={stock._id} className="flex justify-between items-center bg-slate-50 p-4 rounded-lg border border-slate-100">
                                    <div>
                                        <h4 className="font-bold text-slate-800">{stock.pharmacy.name}</h4>
                                        <p className="text-sm text-slate-500">{stock.pharmacy.address}</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <div className="text-2xl font-bold text-green-600">₹{stock.price}</div>
                                            <div className={`text-sm font-semibold ${stock.quantity < 10 ? 'text-red-500' : 'text-green-600'}`}>
                                                {stock.quantity < 10 ? `Only ${stock.quantity} left` : 'Available'}
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => addToCart(stock)}
                                            disabled={stock.quantity === 0}
                                            className={`px-6 py-2 rounded-lg font-semibold transition ${addedToCart[stock._id]
                                                    ? 'bg-green-500 text-white'
                                                    : stock.quantity === 0
                                                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                                        : 'bg-primary hover:bg-sky-600 text-white'
                                                }`}
                                        >
                                            {addedToCart[stock._id] ? '✓ Added!' : stock.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* View Cart Button */}
                    {stocks.length > 0 && (
                        <button
                            onClick={goToCart}
                            className="mt-6 bg-slate-800 hover:bg-slate-900 text-white px-8 py-3 rounded-xl font-semibold transition shadow-md"
                        >
                            View Cart & Checkout →
                        </button>
                    )}
                </div>
            </div>

            {/* Alternatives */}
            {alternatives.length > 0 && (
                <div className="mt-12">
                    <h2 className="text-2xl font-bold mb-6 text-slate-800">Alternative Matches</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {alternatives.map(alt => (
                            <Link to={`/medicine/${alt._id}`} key={alt._id} className="block group">
                                <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-6 border border-slate-100">
                                    <h3 className="font-bold text-slate-800 group-hover:text-primary transition">{alt.name}</h3>
                                    <p className="text-sm text-slate-500">{alt.brand}</p>
                                    <p className="text-xs text-slate-400 mt-2">Same composition: {alt.salt_composition}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MedicineDetails;
