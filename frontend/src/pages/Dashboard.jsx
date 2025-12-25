import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, PieChart as PieIcon } from 'lucide-react';
import api from '../api/api';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import ExpenseChart from '../components/ExpenseChart';
import SummaryCards from '../components/SummaryCards';

const Dashboard = () => {
    const [expenses, setExpenses] = useState([]);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Check auth
        const storedUser = localStorage.getItem('moneyMinderUser');
        if (!storedUser) {
            navigate('/login');
            return;
        }
        setUser(JSON.parse(storedUser));
        fetchExpenses();
    }, [navigate]);

    const fetchExpenses = async () => {
        try {
            const response = await api.get('/expenses');
            setExpenses(response.data); // data is already sorted by backend
        } catch (error) {
            console.error("Failed to fetch expenses", error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('moneyMinderUser');
        navigate('/login');
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-slate-50 pb-12">
            {/* Top Bar */}
            <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <PieIcon className="text-primary w-8 h-8 mr-2" />
                            <span className="text-xl font-bold text-slate-800">MoneyMinder</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="text-sm text-slate-600 hidden sm:block">
                                Hello, {user.email}
                            </span>
                            <button
                                onClick={handleLogout}
                                className="flex items-center space-x-2 text-slate-500 hover:text-red-600 transition-colors px-3 py-2 rounded-md hover:bg-slate-50"
                            >
                                <LogOut size={18} />
                                <span className="text-sm font-medium">Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                <SummaryCards expenses={expenses} />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Form & List */}
                    <div className="lg:col-span-2 space-y-8">
                        <ExpenseForm onExpenseAdded={fetchExpenses} />
                        <ExpenseList expenses={expenses} />
                    </div>

                    {/* Right Column: Chart (Desktop) */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24">
                            <ExpenseChart expenses={expenses} />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
