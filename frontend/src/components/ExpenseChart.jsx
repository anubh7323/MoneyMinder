import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const COLORS = ['#f97316', '#3b82f6', '#a855f7', '#ef4444', '#64748b'];

const ExpenseChart = ({ expenses }) => {
    // Aggregate data by category
    const dataMap = expenses.reduce((acc, curr) => {
        if (!acc[curr.category]) {
            acc[curr.category] = 0;
        }
        acc[curr.category] += curr.amount;
        return acc;
    }, {});

    const data = Object.keys(dataMap).map((key, index) => ({
        name: key,
        value: dataMap[key]
    })).filter(item => item.value > 0);

    if (data.length === 0) return null;

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 h-full flex flex-col items-center justify-center">
            <h3 className="text-lg font-semibold mb-4 text-slate-800 w-full text-left">Spending by Category</h3>
            <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ExpenseChart;
