import React, { createContext, useState, useContext } from 'react';

const DataContext = createContext();

const initialFarmers = [
    { id: 1, name: 'Green Acres Farm', produce: 'Maize', status: 'Active' },
    { id: 2, name: 'Sunrise Poultry', produce: 'Eggs', status: 'Active' },
];

const initialKitchens = [
    { id: 1, name: 'Tasty Bites Kitchen', cuisine: 'Continental', status: 'Active' },
];

const initialStores = [
    { id: 1, name: 'FlexHub Store - Central', location: 'Main Market', status: 'Active' },
];

const initialMarketers = [
    { id: 1, name: 'Jane Marketer', specialty: 'Fresh Produce', status: 'Active' },
];

const initialInvestments = [
    {
        id: 1,
        investorName: 'John Investor',
        farmerId: 1,
        amount: 5000,
        totalReturn: 6000,
        paidBack: 2500,
        status: 'active',
    },
];

const initialProductions = [
    {
        id: 1,
        farmerId: 1,
        produce: 'Maize',
        quantity: 100,
        unit: 'kg',
        status: 'Harvested',
    },
];

const initialSales = [];

const initialTransactions = [
    {
        id: 1,
        type: 'Investment',
        description: 'John Investor invested in Green Acres Farm',
        amount: 5000,
        date: new Date().toLocaleDateString(),
    },
];

export function DataProvider({ children }) {
    const [farmers, setFarmers] = useState(initialFarmers);
    const [kitchens, setKitchens] = useState(initialKitchens);
    const [stores, setStores] = useState(initialStores);
    const [marketers, setMarketers] = useState(initialMarketers);
    const [investments, setInvestments] = useState(initialInvestments);
    const [productions, setProductions] = useState(initialProductions);
    const [sales, setSales] = useState(initialSales);
    const [transactions, setTransactions] = useState(initialTransactions);

    // Generic CRUD for entities
    const createEntity = (type, data) => {
        const id = Date.now() + Math.random();
        let description = `${type} registered: ${data.name}`;

        switch (type) {
            case 'Farmer':
                setFarmers([...farmers, { id, name: data.name, produce: data.produce, status: 'Active' }]);
                break;
            case 'Kitchen':
                setKitchens([...kitchens, { id, name: data.name, cuisine: data.cuisine, status: 'Active' }]);
                break;
            case 'Store':
                setStores([...stores, { id, name: data.name, location: data.location, status: 'Active' }]);
                break;
            case 'Marketer':
                setMarketers([...marketers, { id, name: data.name, specialty: data.specialty, status: 'Active' }]);
                break;
            default:
                break;
        }

        setTransactions([...transactions, { id, type: 'Registration', description, amount: 0, date: new Date().toLocaleDateString() }]);
    };

    const updateEntity = (type, id, data) => {
        switch (type) {
            case 'Farmer':
                setFarmers(farmers.map(f => f.id === id ? { ...f, ...data } : f));
                break;
            case 'Kitchen':
                setKitchens(kitchens.map(k => k.id === id ? { ...k, ...data } : k));
                break;
            case 'Store':
                setStores(stores.map(s => s.id === id ? { ...s, ...data } : s));
                break;
            case 'Marketer':
                setMarketers(marketers.map(m => m.id === id ? { ...m, ...data } : m));
                break;
            default:
                break;
        }
    };

    const deleteEntity = (type, id) => {
        switch (type) {
            case 'Farmer':
                setFarmers(farmers.filter(f => f.id !== id));
                break;
            case 'Kitchen':
                setKitchens(kitchens.filter(k => k.id !== id));
                break;
            case 'Store':
                setStores(stores.filter(s => s.id !== id));
                break;
            case 'Marketer':
                setMarketers(marketers.filter(m => m.id !== id));
                break;
            default:
                break;
        }
    };

    const invest = (investorName, farmerId, amount) => {
        const farmer = farmers.find((f) => f.id === Number(farmerId));
        const totalReturn = amount * 1.2; // 20% return for demo
        const newInvestment = {
            id: Date.now() + Math.random(),
            investorName,
            farmerId: Number(farmerId),
            amount: Number(amount),
            totalReturn,
            paidBack: 0,
            status: 'active',
        };
        setInvestments([...investments, newInvestment]);
        setTransactions([...transactions, {
            id: Date.now() + Math.random(),
            type: 'Investment',
            description: `${investorName} invested $${amount} in ${farmer?.name || 'Unknown Farmer'}`,
            amount: Number(amount),
            date: new Date().toLocaleDateString(),
        }]);
    };

    const deleteInvestment = (id) => {
        setInvestments(investments.filter(inv => inv.id !== id));
    };

    const recordProduction = (farmerId, produce, quantity, unit) => {
        const farmer = farmers.find((f) => f.id === Number(farmerId));
        const newProduction = {
            id: Date.now() + Math.random(),
            farmerId: Number(farmerId),
            produce,
            quantity: Number(quantity),
            unit,
            status: 'Harvested',
        };
        setProductions([...productions, newProduction]);
        setTransactions([...transactions, {
            id: Date.now() + Math.random(),
            type: 'Production',
            description: `${farmer?.name || 'Farmer'} produced ${quantity}${unit} of ${produce}`,
            amount: 0,
            date: new Date().toLocaleDateString(),
        }]);
    };

    const deleteProduction = (id) => {
        setProductions(productions.filter(p => p.id !== id));
    };

    const recordSale = (productionId, storeId, marketerId, quantity, unitPrice) => {
        const production = productions.find((p) => p.id === Number(productionId));
        const store = stores.find((s) => s.id === Number(storeId));
        const marketer = marketers.find((m) => m.id === Number(marketerId));
        const total = Number(quantity) * Number(unitPrice);

        const marketerCommission = total * 0.1;
        const farmerProfit = total * 0.4;
        let investorRepayment = total * 0.5;

        const farmerInvestment = investments.find(
            (inv) => inv.farmerId === production?.farmerId && inv.status === 'active'
        );

        let updatedInvestments = investments;
        let investorId = null;

        if (farmerInvestment) {
            investorId = farmerInvestment.id;
            const remaining = farmerInvestment.totalReturn - farmerInvestment.paidBack;
            if (investorRepayment > remaining) investorRepayment = remaining;

            updatedInvestments = investments.map((inv) => {
                if (inv.id === investorId) {
                    const newPaidBack = inv.paidBack + investorRepayment;
                    return {
                        ...inv,
                        paidBack: newPaidBack,
                        status: newPaidBack >= inv.totalReturn ? 'completed' : 'active',
                    };
                }
                return inv;
            });
            setInvestments(updatedInvestments);
        } else {
            investorRepayment = 0;
        }

        const newSale = {
            id: Date.now() + Math.random(),
            productionId: Number(productionId),
            storeId: Number(storeId),
            marketerId: Number(marketerId),
            quantity: Number(quantity),
            unitPrice: Number(unitPrice),
            total,
            marketerCommission,
            farmerProfit,
            investorRepayment,
            date: new Date().toLocaleDateString(),
        };

        setSales([...sales, newSale]);

        const newTransactions = [
            {
                id: Date.now() + Math.random(),
                type: 'Sale',
                description: `Sale of ${quantity} ${production?.unit || 'units'} from ${production?.produce || 'produce'} at ${store?.name || 'Store'}`,
                amount: total,
                date: new Date().toLocaleDateString(),
            },
            {
                id: Date.now() + Math.random(),
                type: 'Marketer Commission',
                description: `${marketer?.name || 'Marketer'} earned commission`,
                amount: marketerCommission,
                date: new Date().toLocaleDateString(),
            },
            {
                id: Date.now() + Math.random(),
                type: 'Farmer Profit',
                description: `${production?.farmerId ? farmers.find((f) => f.id === production.farmerId)?.name : 'Farmer'} earned profit`,
                amount: farmerProfit,
                date: new Date().toLocaleDateString(),
            },
        ];

        if (investorRepayment > 0) {
            newTransactions.push({
                id: Date.now() + Math.random(),
                type: 'Investor Repayment',
                description: `Repayment for investment #${investorId}`,
                amount: investorRepayment,
                date: new Date().toLocaleDateString(),
            });
        }

        setTransactions([...transactions, ...newTransactions]);
    };

    const deleteSale = (id) => {
        setSales(sales.filter(s => s.id !== id));
    };

    const value = {
        farmers,
        kitchens,
        stores,
        marketers,
        investments,
        productions,
        sales,
        transactions,
        createEntity,
        updateEntity,
        deleteEntity,
        invest,
        deleteInvestment,
        recordProduction,
        deleteProduction,
        recordSale,
        deleteSale,
    };

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
    return useContext(DataContext);
}