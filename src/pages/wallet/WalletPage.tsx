import React, { useState, useEffect } from 'react';
import { CreditCard, History, ArrowUpRight, CheckCircle } from 'lucide-react';
import { Card, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const WalletPage: React.FC = () => {
  const [showTransfer, setShowTransfer] = useState(false);
  
  const [balance, setBalance] = useState(() => {
    const savedBalance = localStorage.getItem('nexus_balance');
    return savedBalance ? parseFloat(savedBalance) : 850000.00; 
  });

  const [transferId, setTransferId] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  
  const [transactions, setTransactions] = useState([
    { name: 'Ratan Tata (Investment)', amount: 150000, status: 'Completed', type: 'credit', date: 'Jan 05, 2026' },
    { name: 'Server Maintenance', amount: 1200, status: 'Pending', type: 'debit', date: 'Jan 06, 2026' },
  ]);

  useEffect(() => {
    localStorage.setItem('nexus_balance', balance.toString());
  }, [balance]);

  const handleConfirmTransfer = () => {
    const amountNum = parseFloat(transferAmount);

    if (!transferId || isNaN(amountNum) || amountNum <= 0) {
      alert("Please enter a valid Wallet ID and Amount");
      return;
    }

    if (amountNum > balance) {
      alert("Oops! Insufficient Balance in your Nexus Wallet.");
      return;
    }

    const newBalance = balance - amountNum;
    setBalance(newBalance);

    const newTx = {
      name: `Fund Transfer to ${transferId}`,
      amount: amountNum,
      status: 'Completed',
      type: 'debit',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    };
    setTransactions([newTx, ...transactions]);

    setShowTransfer(false);
    setTransferId('');
    setTransferAmount('');
  };

  return (
    <div className="p-6 space-y-6 animate-fade-in max-w-[1400px] mx-auto">
      <div className="flex justify-between items-center mb-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Financial Wallet</h1>
          <p className="text-sm text-gray-500">Real-time capital management</p>
        </div>
        <div className="flex gap-3">
           <Button onClick={() => setShowTransfer(true)} className="bg-primary-600 text-white px-8 py-2 shadow-lg hover:scale-105 transition-transform">
             + Transfer Funds
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-none shadow-2xl relative min-h-[250px] flex flex-col justify-center overflow-hidden group">
             <CardBody className="p-10 text-white relative z-10">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-primary-400 text-xs font-black uppercase tracking-[0.3em] mb-2">Available Capital</p>
                        <h2 className="text-6xl font-black tracking-tighter">
                        ${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </h2>
                    </div>
                    <div className="p-4 bg-white/5 rounded-3xl backdrop-blur-xl border border-white/10">
                        <CreditCard size={32} className="text-primary-400" />
                    </div>
                </div>
                
                <div className="mt-12 flex gap-12 border-t border-white/5 pt-6">
                   <div>
                     <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Vault ID</p>
                     <p className="text-sm font-mono mt-1 text-slate-300">NX-GLOBAL-8821</p>
                   </div>
                   <div>
                     <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Status</p>
                     <p className="text-sm font-bold mt-1 text-green-400 flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> Verified
                     </p>
                   </div>
                </div>
             </CardBody>
             <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-600/20 rounded-full blur-[120px]"></div>
          </Card>

          <Card className="border-none shadow-sm bg-white overflow-hidden">
             <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                <h3 className="font-bold text-gray-800 flex items-center gap-2"><History size={20} className="text-primary-600" /> Activity Log</h3>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-[11px] uppercase font-black text-gray-400 tracking-wider">
                    <tr>
                      <th className="px-8 py-5">Recipient</th>
                      <th className="px-8 py-5">Amount</th>
                      <th className="px-8 py-5">Date & Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {transactions.map((tx, i) => (
                      <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-8 py-5">
                            <p className="text-sm font-bold text-gray-800">{tx.name}</p>
                        </td>
                        <td className={`px-8 py-5 text-sm font-black ${tx.type === 'debit' ? 'text-red-500' : 'text-green-600'}`}>
                          {tx.type === 'debit' ? '-' : '+'}${tx.amount.toLocaleString()}
                        </td>
                        <td className="px-8 py-5">
                            <div className="flex items-center gap-3">
                                <span className="text-[11px] text-gray-500 font-bold">{tx.date}</span>
                                <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase ${tx.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                    {tx.status}
                                </span>
                            </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </Card>
        </div>

        <div className="space-y-6">
           <Card className="bg-primary-600 border-none shadow-xl text-white">
              <CardBody className="p-8">
                 <h4 className="font-bold text-lg">Safety First</h4>
                 <p className="text-xs text-primary-100 mt-2 leading-relaxed">Transactions are protected by Nexus Secure Protocol.</p>
                 <div className="mt-6 p-4 bg-white/10 rounded-2xl flex items-center gap-4 text-white">
                    <ArrowUpRight size={24}/>
                    <div>
                       <p className="text-[10px] font-bold uppercase opacity-60">Account Health</p>
                       <p className="text-xl font-black">Excellent</p>
                    </div>
                 </div>
              </CardBody>
           </Card>
        </div>
      </div>

      {/* FIXED MODAL CODE BELOW */}
      {showTransfer && (
        <div className="fixed inset-0 z-[200] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="bg-primary-600 p-10 text-white text-center">
              <h3 className="text-2xl font-black">Move Funds</h3>
              <p className="text-primary-100 text-xs mt-2">Instant P2P Settlement</p>
            </div>
            <div className="p-10 space-y-6">
              <div className="space-y-2">
                {/* FIXED LABEL TAGS HERE */}
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Recipient ID</label>
                <Input 
                    placeholder="NX-USER-772" 
                    value={transferId}
                    onChange={(e) => setTransferId(e.target.value)}
                    className="bg-gray-50 border-none h-14 rounded-2xl"
                />
              </div>
              <div className="space-y-2">
                {/* FIXED LABEL TAGS HERE */}
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Amount ($)</label>
                <Input 
                    type="number"
                    placeholder="0.00" 
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(e.target.value)}
                    className="bg-gray-50 border-none h-14 rounded-2xl font-black text-lg"
                />
              </div>
              <div className="pt-6 space-y-3">
                 <Button onClick={handleConfirmTransfer} className="w-full py-7 bg-primary-600 text-white rounded-[1.2rem] font-black shadow-xl">
                   Execute Transfer
                 </Button>
                 <Button onClick={() => setShowTransfer(false)} variant="ghost" className="w-full text-gray-400 font-bold">
                   Cancel
                 </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};