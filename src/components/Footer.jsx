
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Brand */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-4">MediCheck</h2>
                    <p className="mb-4">
                        Your trusted partner for finding medicines, comparing prices, and ensuring availability.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><Link to="/" className="hover:text-primary transition">Home</Link></li>
                        <li><Link to="/about" className="hover:text-primary transition">About Us</Link></li>
                        <li><Link to="/contact" className="hover:text-primary transition">Contact</Link></li>
                        <li><Link to="/pharmacies" className="hover:text-primary transition">Pharmacies</Link></li>
                    </ul>
                </div>

                {/* Legal */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Legal</h3>
                    <ul className="space-y-2">
                        <li><Link to="/privacy" className="hover:text-primary transition">Privacy Policy</Link></li>
                        <li><Link to="/terms" className="hover:text-primary transition">Terms of Service</Link></li>
                    </ul>
                </div>

                {/* Social / Contact */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Connect</h3>
                    <p className="mb-2">support@medicheck.com</p>
                    <p>+1 234 567 890</p>
                    <div className="flex gap-4 mt-4">
                        {/* Social Icons Placeholders */}
                        <div className="w-8 h-8 bg-slate-700 rounded-full hover:bg-primary transition"></div>
                        <div className="w-8 h-8 bg-slate-700 rounded-full hover:bg-primary transition"></div>
                        <div className="w-8 h-8 bg-slate-700 rounded-full hover:bg-primary transition"></div>
                    </div>
                </div>
            </div>
            <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm">
                © {new Date().getFullYear()} MediCheck. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
