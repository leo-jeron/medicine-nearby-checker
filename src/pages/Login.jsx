import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();

            if (res.ok) {
                // Save user to local storage (very basic auth)
                localStorage.setItem('user', JSON.stringify(data.user));
                if (data.user.role === 'pharmacy_owner') {
                    navigate('/dashboard');
                } else {
                    navigate('/');
                }
            } else {
                setError(data.message);
            }
        } catch (err) {
            setError('Login failed');
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[80vh] bg-slate-50">
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md border border-slate-100">
                <h2 className="text-2xl font-bold mb-6 text-center text-slate-800">Login</h2>
                {error && <div className="bg-red-50 text-red-500 p-3 rounded mb-4 text-sm">{error}</div>}

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-600 mb-1">Email</label>
                        <input
                            type="email"
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-primary"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="john@pharmacy.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-600 mb-1">Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-primary"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="password123"
                        />
                    </div>
                    <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-sky-600 transition">
                        Login
                    </button>
                </form>
                <div className="mt-4 text-center text-sm text-slate-500">
                    <p>Demo Pharmacy: john@pharmacy.com / password123</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
