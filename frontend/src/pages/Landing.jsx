import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PieChart, TrendingUp, ShieldCheck } from 'lucide-react';

const Landing = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect if already logged in
        const user = localStorage.getItem('moneyMinderUser');
        if (user) {
            navigate('/dashboard');
        }
    }, [navigate]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col">
            {/* Header */}
            <header className="px-6 py-6 flex justify-between items-center max-w-7xl mx-auto w-full">
                <div className="flex items-center space-x-2">
                    <PieChart className="text-primary w-8 h-8" />
                    <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                        MoneyMinder
                    </span>
                </div>
                <div className="space-x-4">
                    <Link to="/login" className="px-4 py-2 text-slate-600 font-medium hover:text-primary transition-colors">
                        Login
                    </Link>
                    <Link to="/signup" className="px-5 py-2.5 bg-primary text-white font-medium rounded-full shadow-lg hover:bg-blue-700 transition-all hover:shadow-xl">
                        Sign Up
                    </Link>
                </div>
            </header>

            {/* Hero */}
            <main className="flex-grow flex flex-col items-center justify-center text-center px-6 py-12">
                <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
                    Track expenses.<br />
                    <span className="text-primary">Understand spending.</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-600 max-w-2xl mb-10">
                    Takes seconds to record, minutes to understand. The simple, clean way to stay on top of your financial life.
                </p>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                    <Link to="/signup" className="px-8 py-3.5 bg-primary text-white text-lg font-semibold rounded-full shadow-lg hover:bg-blue-700 transition-all hover:scale-105">
                        Get Started Free
                    </Link>
                    <Link to="/login" className="px-8 py-3.5 bg-white text-slate-700 text-lg font-semibold rounded-full shadow-md hover:bg-slate-50 transition-all border border-slate-100">
                        Log In
                    </Link>
                </div>

                {/* Features */}
                <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mx-auto mb-4">
                            <TrendingUp size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Track Instantly</h3>
                        <p className="text-slate-500">Log expenses in seconds with our clean, simple interface.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mx-auto mb-4">
                            <PieChart size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Visualize Data</h3>
                        <p className="text-slate-500">See exactly where your money goes with beautiful charts.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mx-auto mb-4">
                            <ShieldCheck size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Stay in Control</h3>
                        <p className="text-slate-500">No complex settings. Just the features you need.</p>
                    </div>
                </div>
            </main>

            <footer className="py-8 text-center text-slate-400 text-sm">
                © 2024 MoneyMinder MVP. For educational purposes.
            </footer>
        </div>
    );
};

export default Landing;
