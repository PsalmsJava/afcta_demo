import React, { useState } from 'react';
import { useData } from '../context/DataContext';

export default function InvestmentsPage() {
    const { farmers, investments, invest, deleteInvestment } = useData();
    const [investorName, setInvestorName] = useState('');
    const [farmerId, setFarmerId] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        invest(investorName, farmerId, amount);
        setInvestorName('');
        setFarmerId('');
        setAmount('');
    };

    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Investments</h1>

            <div className="card">
                <h2 style={{ marginBottom: '15px' }}>New Investment</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Investor Name</label>
                        <input value={investorName} onChange={(e) => setInvestorName(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Farmer</label>
                        <select value={farmerId} onChange={(e) => setFarmerId(e.target.value)} required>
                            <option value="">Select Farmer</option>
                            {farmers.map((f) => (
                                <option key={f.id} value={f.id}>{f.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Amount ($)</label>
                        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} required />
                    </div>
                    <button type="submit">Invest</button>
                </form>
            </div>

            <div className="card">
                <h2>Investment Portfolio</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Investor</th>
                            <th>Farmer</th>
                            <th>Amount</th>
                            <th>Expected Return</th>
                            <th>Paid Back</th>
                            <th>Progress</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {investments.map((inv) => {
                            const farmer = farmers.find((f) => f.id === inv.farmerId);
                            const progress = Math.min(100, (inv.paidBack / inv.totalReturn) * 100);
                            return (
                                <tr key={inv.id}>
                                    <td>{inv.investorName}</td>
                                    <td>{farmer?.name || 'Unknown'}</td>
                                    <td>${inv.amount}</td>
                                    <td>${inv.totalReturn}</td>
                                    <td>${inv.paidBack}</td>
                                    <td>
                                        <div className="progress-bar">
                                            <div className="progress-fill" style={{ width: `${progress}%` }} />
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`badge ${inv.status === 'active' ? 'active' : 'completed'}`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button onClick={() => deleteInvestment(inv.id)} className="danger">Delete</button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}