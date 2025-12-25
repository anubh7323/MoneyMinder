import React from 'react';
// date-fns import removed


const ExpenseList = ({ expenses }) => {
    if (expenses.length === 0) {
        return (
            <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 text-center text-slate-500">
                <p>No expenses yet. Add your first expense above!</p>
            </div>
        );
    }

    const getCategoryColor = (cat) => {
        switch (cat) {
            case 'Food': return 'bg-orange-100 text-orange-700';
            case 'Travel': return 'bg-blue-100 text-blue-700';
            case 'Shopping': return 'bg-purple-100 text-purple-700';
            case 'Bills': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
                <h3 className="text-lg font-semibold text-slate-800">Recent Transactions</h3>
            </div>
            <div className="divide-y divide-slate-100">
                {expenses.map((expense) => (
                    <div key={expense._id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="flex items-center space-x-4">
                            <div className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(expense.category)}`}>
                                {expense.category}
                            </div>
                            <div>
                                <p className="font-medium text-slate-800">{expense.title}</p>
                                <p className="text-xs text-slate-500">{new Date(expense.date).toLocaleDateString()}</p>
                            </div>
                        </div>
                        <span className="font-bold text-slate-800">
                            -${expense.amount.toFixed(2)}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ExpenseList;
