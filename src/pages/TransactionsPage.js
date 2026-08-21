import React from 'react';
import { useData } from '../context/DataContext';

export default function TransactionsPage() {
    const { transactions } = useData();

    return (
        <div>
            <h1 style={{ marginBottom: '20px' }}>Transactions</h1>
            <div className="card">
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
                        {transactions.slice().reverse().map((t) => (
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