import React from 'react';
import { useData } from '../context/DataContext';

export default function Dashboard() {
    const { investments, sales, transactions, farmers } = useData();

    const totalInvested = investments.reduce((sum, i) => sum + i.amount, 0);
    const totalRepaid = investments.reduce((sum, i) => sum + i.paidBack, 0);
    const totalSales = sales.reduce((sum, s) => sum + s.total, 0);
    const totalFarmerProfit = sales.reduce((sum, s) => sum + s.farmerProfit, 0);
    const activeFarmers = farmers.filter((f) => f.status === 'Active').length;

    const recentTransactions = transactions.slice(-5).reverse();

    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Overview Dashboard</h1>
            <div className="grid">
                <div className="stat">
                    <h3>Total Invested</h3>
                    <p>${totalInvested}</p>
                </div>
                <div className="stat">
                    <h3>Total Repaid</h3>
                    <p>${totalRepaid}</p>
                </div>
                <div className="stat">
                    <h3>Total Sales</h3>
                    <p>${totalSales}</p>
                </div>
                <div className="stat">
                    <h3>Farmer Profit</h3>
                    <p>${totalFarmerProfit}</p>
                </div>
                <div className="stat">
                    <h3>Active Farmers</h3>
                    <p>{activeFarmers}</p>
                </div>
            </div>

            <div className="card">
                <h2 style={{ marginBottom: '15px' }}>Recent Transactions</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Type</th>
                            <th>Description</th>
                            <th>Amount</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentTransactions.map((t) => (
                            <tr key={t.id}>
                                <td>{t.type}</td>
                                <td>{t.description}</td>
                                <td>${t.amount}</td>
                                <td>{t.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}