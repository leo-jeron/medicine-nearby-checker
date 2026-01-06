import React, { useState, useEffect } from 'react';

const PublicHistory = () => {
    const [history, setHistory] = useState([]);
    const [formData, setFormData] = useState({
        symptom: '',
        medicineDescription: '',
        effectiveness: 'Worked',
        user: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/public-history');
            const data = await res.json();
            setHistory(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/public-history', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                fetchHistory(); // Refresh list
                setFormData({
                    symptom: '',
                    medicineDescription: '',
                    effectiveness: 'Worked',
                    user: ''
                });
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-slate-800 mb-4">Public Medicine History</h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        A community-driven log of medicine usage. Share your experience to help others find what works,
                        even if you don't know the exact medicine name.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Add Entry Form */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-24">
                            <h2 className="text-2xl font-bold text-slate-800 mb-6">Add Entry</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Symptom / Condition</label>
                                    <input
                                        type="text"
                                        name="symptom"
                                        value={formData.symptom}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                                        placeholder="e.g., Headache, Cold..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Medicine Description</label>
                                    <textarea
                                        name="medicineDescription"
                                        value={formData.medicineDescription}
                                        onChange={handleChange}
                                        required
                                        rows="3"
                                        className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                                        placeholder="Color, shape, or name if known..."
                                    ></textarea>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Effectiveness</label>
                                    <select
                                        name="effectiveness"
                                        value={formData.effectiveness}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                                    >
                                        <option value="Worked">Worked</option>
                                        <option value="Partial relief">Partial relief</option>
                                        <option value="Did not work">Did not work</option>
                                        <option value="Adverse reaction">Adverse reaction</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Your Name (Optional)</label>
                                    <input
                                        type="text"
                                        name="user"
                                        value={formData.user}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition"
                                        placeholder="Anonymous"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-primary hover:bg-sky-600 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-blue-900/10"
                                >
                                    Share Experience
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* History Feed */}
                    <div className="lg:col-span-2">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-slate-800">Recent Updates</h2>
                            <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                                {history.length} {history.length === 1 ? 'Entry' : 'Entries'}
                            </span>
                        </div>

                        {loading ? (
                            <div className="flex justify-center py-12">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {history.map((item) => (
                                    <div key={item._id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <h3 className="text-lg font-bold text-slate-800 mb-1">{item.symptom}</h3>
                                                <p className="text-slate-600 mb-3">{item.medicineDescription}</p>
                                                <div className="flex gap-2 text-sm">
                                                    <span className={`px-2 py-0.5 rounded-md font-medium ${item.effectiveness === 'Worked' ? 'bg-green-100 text-green-700' :
                                                            item.effectiveness === 'Did not work' ? 'bg-red-100 text-red-700' :
                                                                'bg-yellow-100 text-yellow-700'
                                                        }`}>
                                                        {item.effectiveness}
                                                    </span>
                                                    <span className="text-slate-400">•</span>
                                                    <span className="text-slate-500">By {item.user || 'Anonymous'}</span>
                                                </div>
                                            </div>
                                            <div className="text-xs text-slate-400 whitespace-nowrap">
                                                {new Date(item.date).toLocaleDateString()}
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {history.length === 0 && (
                                    <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
                                        <p className="text-slate-500">No public history entries yet. Be the first to share!</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PublicHistory;
