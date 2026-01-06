
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

const Home = () => {
    const [query, setQuery] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        // Scroll to medicines section when search button is clicked
        if (query) {
            setTimeout(() => {
                const element = document.getElementById('medicines');
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }
    };

    const medicines = [
        {
            id: 1,
            name: "Paracetamol 500mg",
            type: "Tablet",
            price: "₹5.00",
            brand: "MediCare",
            image: "https://images.apollo247.com/pub/media/catalog/product/p/a/par0023.jpg"
        },
        {
            id: 2,
            name: "Amoxicillin 250mg",
            type: "Capsule",
            price: "₹12.50",
            brand: "BioTech",
            image: "https://www.netmeds.com/images/product-v1/600x600/341334/amoxicillin_250mg_capsule_10s_0.jpg"
        },
        {
            id: 3,
            name: "Cetirizine 10mg",
            type: "Tablet",
            price: "₹4.20",
            brand: "AllerGone",
            image: "https://www.netmeds.com/images/product-v1/600x600/325091/cetzine_10mg_tablet_10s_0.jpg"
        },
        {
            id: 4,
            name: "Vitamin C 1000mg",
            type: "Tablet",
            price: "₹8.99",
            brand: "HealthBoost",
            image: "https://www.netmeds.com/images/product-v1/600x600/414977/limcee_chewable_vitamin_c_orange_500mg_tablet_15s_0.jpg"
        },
        {
            id: 5,
            name: "Ibuprofen 400mg",
            type: "Tablet",
            price: "₹6.50",
            brand: "PainFree",
            image: "https://www.netmeds.com/images/product-v1/600x600/406007/brufen_400mg_tablet_15s_0.jpg"
        },
        {
            id: 6,
            name: "Aspirin 75mg",
            type: "Tablet",
            price: "₹3.50",
            brand: "HeartSafe",
            image: "https://www.netmeds.com/images/product-v1/600x600/341460/ecosprin_75mg_tablet_14s_0.jpg"
        },
        {
            id: 7,
            name: "Dolo 650",
            type: "Tablet",
            price: "₹2.00",
            brand: "Micro Labs",
            image: "https://www.netmeds.com/images/product-v1/600x600/341545/dolo_650mg_tablet_15s_0.jpg"
        },
        {
            id: 8,
            name: "Azithromycin 500",
            type: "Tablet",
            price: "₹15.00",
            brand: "Zithro",
            image: "https://www.netmeds.com/images/product-v1/600x600/341511/azithral_500mg_tablet_5s_0.jpg"
        },
        {
            id: 9,
            name: "Metformin 500mg",
            type: "Tablet",
            price: "₹7.00",
            brand: "DiaCare",
            image: "https://www.netmeds.com/images/product-v1/600x600/341609/glycomet_500mg_tablet_20s_0.jpg"
        }
    ];
    const filteredMedicines = medicines.filter(med =>
        med.name.toLowerCase().includes(query.toLowerCase()) ||
        med.type.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="relative pt-24 pb-32 overflow-hidden">
                {/* Background Image with Transparency Overlay */}
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: "url('https://stock.adobe.com/search?k=pharmacy+background')",
                    }}
                >
                    {/* Gradient Overlay for Transparency/Readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-50/95 to-white/80 backdrop-blur-sm"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold text-slate-800 mb-6 leading-tight drop-shadow-sm">
                        Healthcare made <span className="text-primary">Simple</span>.
                    </h1>
                    <p className="text-xl text-slate-700/90 font-medium mb-10 max-w-2xl mx-auto drop-shadow-sm">
                        Instantly find medicines, compare prices across local pharmacies, and get delivery in minutes.
                    </p>

                    <form onSubmit={handleSearch} className="w-full max-w-2xl mx-auto relative shadow-2xl shadow-blue-900/10 rounded-full bg-white/80 backdrop-blur-md border border-white/50 transition-transform hover:scale-[1.01]">
                        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search for medicines, brands, or symptoms..."
                            className="w-full pl-16 pr-32 py-5 rounded-full bg-transparent border-none focus:ring-2 focus:ring-primary/50 text-lg text-slate-800 placeholder:text-slate-500"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="absolute right-2 top-2 bottom-2 bg-primary hover:bg-sky-600 text-white px-8 rounded-full font-bold transition-all shadow-md hover:shadow-lg"
                        >
                            Search
                        </button>
                    </form>

                    <div className="mt-8 flex justify-center gap-4 text-sm text-slate-700 font-semibold">
                        <span className="bg-white/60 px-3 py-1 rounded-full backdrop-blur-sm">⚡ Instant checks</span>
                        <span className="bg-white/60 px-3 py-1 rounded-full backdrop-blur-sm">🛡️ 100% Safe</span>
                        <span className="bg-white/60 px-3 py-1 rounded-full backdrop-blur-sm">📍 Local Inventory</span>
                    </div>
                </div>
            </div>

            {/* Featured Categories */}
            <div className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">Browse by Category</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <CategoryCard icon="💊" title="Prescriptions" color="bg-blue-50 text-blue-600" />
                        <CategoryCard icon="🧴" title="Personal Care" color="bg-pink-50 text-pink-600" />
                        <CategoryCard icon="👶" title="Baby Care" color="bg-yellow-50 text-yellow-600" />
                        <CategoryCard icon="🏋️" title="Fitness" color="bg-green-50 text-green-600" />
                    </div>
                </div>
            </div>

            {/* Features / Value Prop */}
            <div className="py-20 bg-slate-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon="📍"
                            title="Nearby Stores"
                            desc="Locate pharmacies closest to you that have your medicine in stock right now."
                        />
                        <FeatureCard
                            icon="💰"
                            title="Best Prices"
                            desc="Compare real-time prices to ensure you never overpay for your healthcare."
                        />
                        <FeatureCard
                            icon="🔄"
                            title="Generic Substitutes"
                            desc="Find certified cheaper alternatives with the exact same composition."
                        />
                    </div>
                </div>
            </div>

            {/* Medicine Results Section */}
            {query && (
                <div className="py-12 bg-white min-h-[400px]" id="medicines">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-slate-800 mb-8">
                            Results for "{query}"
                        </h2>

                        {filteredMedicines.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {filteredMedicines.map((med) => (
                                    <MedicineCard key={med.id} medicine={med} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 text-slate-500">
                                <div className="text-6xl mb-4">🔍</div>
                                <p className="text-xl">No medicines found for "{query}"</p>
                                <p>Try searching for "Paracetamol", "Dolo", or "Vitamin"</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* How It Works */}
            <div className="py-20 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-slate-800 mb-16">How do we work?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-slate-100 -z-10"></div>

                        <StepCard number="1" title="Search" desc="Enter your medicine name" />
                        <StepCard number="2" title="Compare" desc="See availability & prices" />
                        <StepCard number="3" title="Buy" desc="Visit store or order online" />
                    </div>
                </div>
            </div>


            {/* Testimonials */}
            <div className="py-20 bg-slate-900 text-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">What our users say</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <TestimonialCard
                            name="Sarah Johnson"
                            role="Mother of two"
                            text="MediCheck saved me so much time. I found my son's prescription at a pharmacy I didn't even know existed!"
                        />
                        <TestimonialCard
                            name="Michael Chen"
                            role="Fitness Enthusiast"
                            text="I use it to compare supplement prices. I save about $20 every month just by checking here first."
                        />
                    </div>
                </div>
            </div>

            {/* CTA App Download */}
            <div className="py-24 bg-primary text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <h2 className="text-4xl font-bold mb-6">Healthcare in your pocket</h2>
                    <p className="text-lg text-blue-100 mb-10 max-w-xl mx-auto">
                        Download our mobile app to track your prescriptions, set reminders, and order on the go.
                    </p>
                    <div className="flex justify-center gap-4">
                        <button className="bg-white text-primary px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition shadow-lg flex items-center gap-2">
                            🍎 App Store
                        </button>
                        <button className="bg-blue-800 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-900 transition shadow-lg flex items-center gap-2 border border-blue-700">
                            🤖 Play Store
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-white/50 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none"></div>
        <div className="text-4xl mb-6 bg-blue-50/80 w-16 h-16 flex items-center justify-center rounded-2xl relative z-10">{icon}</div>
        <h3 className="text-xl font-bold text-slate-800 mb-3 relative z-10">{title}</h3>
        <p className="text-slate-500 leading-relaxed relative z-10">{desc}</p>
    </div>
);

const CategoryCard = ({ icon, title, color }) => (
    <div className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-sm hover:shadow-md transition border border-white/50 cursor-pointer group text-center hover:-translate-y-1 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none"></div>
        <div className={`w-16 h-16 mx-auto ${color} bg-opacity-90 rounded-full flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform relative z-10`}>
            {icon}
        </div>
        <h3 className="font-semibold text-slate-700 group-hover:text-primary transition relative z-10">{title}</h3>
    </div>
);

const StepCard = ({ number, title, desc }) => (
    <div className="flex flex-col items-center">
        <div className="w-24 h-24 bg-white border-4 border-blue-50 rounded-full flex items-center justify-center text-2xl font-bold text-primary mb-6 shadow-sm relative z-0">
            {number}
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
        <p className="text-slate-500">{desc}</p>
    </div>
);

const TestimonialCard = ({ name, role, text }) => (
    <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
        <div className="flex text-yellow-400 mb-4">★★★★★</div>
        <p className="text-slate-300 mb-6 italic">"{text}"</p>
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-600 rounded-full flex items-center justify-center font-bold text-slate-400">
                {name[0]}
            </div>
            <div>
                <div className="font-bold text-white">{name}</div>
                <div className="text-sm text-slate-500">{role}</div>
            </div>
        </div>
    </div>
);



const MedicineCard = ({ medicine }) => {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    const handleAddToCart = (e) => {
        e.stopPropagation();
        addToCart(medicine);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100 overflow-hidden group">
            <div className="bg-gradient-to-br from-blue-50 to-sky-50 flex items-center justify-center p-4 group-hover:scale-105 transition-transform h-[140px] relative overflow-hidden">
                {medicine.image ? (
                    <img
                        src={medicine.image}
                        alt={medicine.name}
                        className="w-[100px] h-[100px] object-contain"
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextElementSibling.style.display = 'flex';
                        }}
                    />
                ) : null}
                <div
                    className="flex flex-col items-center justify-center text-sky-400"
                    style={{ display: medicine.image ? 'none' : 'flex' }}
                >
                    <div className="text-5xl mb-2">💊</div>
                    <div className="text-xs text-slate-400 font-medium">Medicine</div>
                </div>
            </div>
            <div className="p-5">
                <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">{medicine.type}</div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">{medicine.name}</h3>
                <div className="flex justify-between items-center text-sm text-slate-500 mb-4">
                    <span>{medicine.brand}</span>
                </div>
                <div className="flex items-center justify-between mt-4">
                    <span className="text-lg font-bold text-slate-900">{medicine.price}</span>
                    <button
                        onClick={handleAddToCart}
                        className={`${added
                            ? 'bg-green-500 text-white'
                            : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                            } px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300`}
                    >
                        {added ? '✓ Added' : 'Add +'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Home;
