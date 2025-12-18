import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';

const SearchResults = () => {
    const location = useLocation();
    const query = new URLSearchParams(location.search).get('query');
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMedicines = async () => {
            setLoading(true);
            try {
                const res = await fetch(`http://localhost:5000/api/medicines/search?query=${query}`);
                const data = await res.json();
                setMedicines(data);
            } catch (error) {
                console.error("Error fetching medicines:", error);
            } finally {
                setLoading(false);
            }
        };

        if (query) {
            fetchMedicines();
        }
    }, [query]);

    return (
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">
                Search Results for "<span className="text-primary">{query}</span>"
            </h2>

            {loading ? (
                <div className="text-center py-20 text-slate-500">Loading...</div>
            ) : medicines.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-xl text-slate-600">No medicines found matching your search.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {medicines.map((med) => (
                        <Link to={`/medicine/${med._id}`} key={med._id} className="block group">
                            <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition p-6 border border-slate-100">
                                <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-lg mb-4 flex items-center justify-center h-[120px] relative overflow-hidden">
                                    {med.image_url ? (
                                        <img
                                            src={med.image_url}
                                            alt={med.name}
                                            className="w-[100px] h-[100px] object-contain"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                                e.target.nextElementSibling.style.display = 'flex';
                                            }}
                                        />
                                    ) : null}
                                    <div
                                        className="flex flex-col items-center justify-center text-sky-400"
                                        style={{ display: med.image_url ? 'none' : 'flex' }}
                                    >
                                        <div className="text-5xl mb-2">💊</div>
                                        <div className="text-xs text-slate-400 font-medium">No Image</div>
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-slate-800 group-hover:text-primary transition">{med.name}</h3>
                                <p className="text-sm text-slate-500 mb-2">{med.brand} • {med.salt_composition}</p>
                                <p className="text-slate-600 text-sm line-clamp-2">{med.description}</p>
                                <div className="mt-4 text-primary font-semibold text-sm">Check Availability &rarr;</div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SearchResults;
