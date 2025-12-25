import React from 'react';
import { Wallet, Receipt } from 'lucide-react';

const SummaryCards = ({ expenses }) => {
    const totalAmount = expenses.reduce((sum, item) => sum + item.amount, 0);
    const transactionCount = expenses.length;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 flex items-center space-x-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
                    <Wallet size={24} />
                </div>
                <div>
                    <p className="text-sm text-slate-500 font-medium">Total Expenses</p>
                    <h3 className="text-2xl font-bold text-slate-800">${totalAmount.toFixed(2)}</h3>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 flex items-center space-x-4">
                <div className="p-3 bg-green-50 text-green-600 rounded-full">
                    <Receipt size={24} />
                </div>
                <div>
                    <p className="text-sm text-slate-500 font-medium">Transactions</p>
                    <h3 className="text-2xl font-bold text-slate-800">{transactionCount}</h3>
                </div>
            </div>
        </div>
    );
};

export default SummaryCards;
