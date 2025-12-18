import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PharmacyDashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    // In a real app, we would fetch the pharmacy ID associated with the user.
    // For this MVP demo, we'll fetch the first pharmacy we find or hardcode if needed.
    // Let's assume we fetch it.
    const [pharmacyId, setPharmacyId] = useState(null);
    const [medicines, setMedicines] = useState([]); // Search results for adding
    const [query, setQuery] = useState('');
    const [selectedMed, setSelectedMed] = useState(null);
    const [price, setPrice] = useState('');
    const [quantity, setQuantity] = useState('');
    const [msg, setMsg] = useState('');

    useEffect(() => {
        if (!user || user.role !== 'pharmacy_owner') {
            navigate('/login');
            return;
        }

        // Fetch user's pharmacy (Mock logic: fetch all and take first belonging to user)
        fetch('http://localhost:5000/api/pharmacies')
            .then(res => res.json())
            .then(data => {
                // In real app, filter by owner_id properly or have an endpoint /my-pharmacy
                // Here we just pick the first one for demo if we can't match ID easily (user.id vs _id)
                // user.id from login response is user._id
                const myPharma = data.find(p => p.owner_id === user.id);
                if (myPharma) setPharmacyId(myPharma._id);
                else if (data.length > 0) setPharmacyId(data[0]._id); // Fallback for seeds
            });

    }, [user, navigate]);

    const handleSearch = async (val) => {
        setQuery(val);
        if (val.length > 2) {
            const res = await fetch(`http://localhost:5000/api/medicines/search?query=${val}`);
            const data = await res.json();
            setMedicines(data);
        } else {
            setMedicines([]);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        if (!pharmacyId || !selectedMed) return;

        try {
            const res = await fetch('http://localhost:5000/api/stock/update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    pharmacyId,
                    medicineId: selectedMed._id,
                    price: Number(price),
                    quantity: Number(quantity)
                })
            });
            if (res.ok) {
                setMsg('Stock Updated Successfully!');
                // Reset form
                setSelectedMed(null);
                setQuery('');
                setPrice('');
                setQuantity('');
                setMedicines([]);
                setTimeout(() => setMsg(''), 3000);
            } else {
                setMsg('Failed to update.');
            }
        } catch (err) {
            console.error(err);
            setMsg('Error updating stock.');
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-slate-800 mb-8">Pharmacy Dashboard</h1>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 max-w-2xl mx-auto">
                <h2 className="text-xl font-bold mb-4">Update Stock Inventory</h2>

                {msg && <div className={`p-3 rounded mb-4 ${msg.includes('Success') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>{msg}</div>}

                <div className="mb-6 relative">
                    <label className="block text-sm font-medium text-slate-600 mb-1">Search Medicine to Update</label>
                    <input
                        type="text"
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-primary"
                        value={query}
                        onChange={(e) => handleSearch(e.target.value)}
                        placeholder="Type medicine name..."
                        disabled={!!selectedMed}
                    />
                    {medicines.length > 0 && !selectedMed && (
                        <div className="absolute z-10 w-full bg-white shadow-lg border border-slate-100 rounded-lg mt-1 max-h-60 overflow-y-auto">
                            {medicines.map(med => (
                                <div
                                    key={med._id}
                                    className="p-3 hover:bg-slate-50 cursor-pointer border-b border-slate-50 last:border-0"
                                    onClick={() => { setSelectedMed(med); setQuery(med.name); }}
                                >
                                    <div className="font-bold text-slate-800">{med.name}</div>
                                    <div className="text-xs text-slate-500">{med.brand}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {selectedMed && (
                    <form onSubmit={handleUpdate} className="space-y-4">
                        <div className="bg-blue-50 p-3 rounded mb-4 text-sm text-blue-700 flex justify-between items-center">
                            <span>Selected: <strong>{selectedMed.name}</strong></span>
                            <button type="button" onClick={() => { setSelectedMed(null); setQuery(''); }} className="text-blue-500 hover:text-blue-700 underline">Change</button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-600 mb-1">Price (₹)</label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-primary"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-600 mb-1">Quantity</label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-primary"
                                    value={quantity}
                                    onChange={(e) => setQuantity(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-sky-600 transition">
                            Update Stock
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default PharmacyDashboard;
