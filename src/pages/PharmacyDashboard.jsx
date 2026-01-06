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
            navigate('/pharmacy-login');
            return;
        }

        // Fetch user's pharmacy
        fetch('http://localhost:5000/api/pharmacies')
            .then(res => res.json())
            .then(data => {
                console.log("All Pharmacies:", data);
                console.log("Current User:", user);
                const myPharma = data.find(p => p.owner_id === user.id || p.owner_id === user._id);

                if (myPharma) {
                    console.log("Found Pharmacy:", myPharma);
                    setPharmacyId(myPharma._id);
                } else if (data.length > 0) {
                    console.warn("No specific pharmacy found for user, falling back to first one");
                    setPharmacyId(data[0]._id); // Fallback for seeds
                }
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

    const [refreshCount, setRefreshCount] = useState(0);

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
                // Trigger refresh of inventory list
                setRefreshCount(c => c + 1);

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
                            Add / Update Stock
                        </button>
                    </form>
                )}
            </div>

            {/* Recently Managed Inventory Section */}
            {pharmacyId && (
                <div className="max-w-4xl mx-auto mt-12">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Recently Managed Inventory</h2>
                    <InventoryList pharmacyId={pharmacyId} refreshTrigger={refreshCount} />
                </div>
            )}
        </div>
    );
};

const InventoryList = ({ pharmacyId, refreshTrigger }) => {
    const [inventory, setInventory] = useState([]);

    useEffect(() => {
        if (!pharmacyId) return;
        console.log("Fetching inventory for pharmacy:", pharmacyId);
        fetch(`http://localhost:5000/api/stock/pharmacy/${pharmacyId}`)
            .then(res => res.json())
            .then(data => {
                console.log("Inventory data received:", data);
                if (Array.isArray(data)) {
                    setInventory(data);
                } else {
                    console.error("Received non-array data for inventory:", data);
                }
            })
            .catch(err => console.error("Error fetching inventory:", err));
    }, [pharmacyId, refreshTrigger]);

    if (inventory.length === 0) return <div className="text-slate-500">No inventory items found. Add some above!</div>;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                        <th className="p-4 font-semibold text-slate-600">Medicine</th>
                        <th className="p-4 font-semibold text-slate-600">Price</th>
                        <th className="p-4 font-semibold text-slate-600">Stock</th>
                        <th className="p-4 font-semibold text-slate-600">Last Updated</th>
                    </tr>
                </thead>
                <tbody>
                    {inventory.map(item => (
                        <tr key={item._id} className="border-b border-slate-50 hover:bg-slate-50 transition">
                            <td className="p-4 font-medium text-slate-800">{item.medicine?.name || 'Unknown'}</td>
                            <td className="p-4 text-slate-600">₹{item.price}</td>
                            <td className="p-4">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${item.quantity < 10 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                    {item.quantity} units
                                </span>
                            </td>
                            <td className="p-4 text-sm text-slate-500">
                                {item.last_updated ? new Date(item.last_updated).toLocaleString() : 'N/A'}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PharmacyDashboard;
