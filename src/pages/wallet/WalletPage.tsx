import React, { useState } from 'react';
import { CreditCard, Wallet, CheckCircle, History, Search, ArrowUpRight, PhoneOff } from 'lucide-react';
import { Card, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const WalletPage: React.FC = () => {
  const [showTransfer, setShowTransfer] = useState(false);

  return (
    <div className="p-6 space-y-6 animate-fade-in max-w-[1400px] mx-auto">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-2">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Financial Wallet</h1>
          <p className="text-sm text-gray-500">Manage your capital and transaction history</p>
        </div>
        <div className="flex gap-3">
           <Button onClick={() => setShowTransfer(true)} className="bg-primary-600 text-white shadow-md hover:bg-primary-700 px-6">
             + Transfer Funds
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Balance Card (Left/Center) */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-slate-900 border-none shadow-xl overflow-hidden relative min-h-[220px] flex flex-col justify-center">
             <CardBody className="p-8 text-white relative z-10">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">Available Balance</p>
                    <h2 className="text-5xl font-black mt-3 tracking-tighter">$250,000.00</h2>
                  </div>
                  <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                    <CreditCard size={28} />
                  </div>
                </div>
                <div className="mt-8 flex gap-8">
                   <div>
                     <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Account Number</p>
                     <p className="text-sm font-mono mt-1">**** **** **** 8821</p>
                   </div>
                   <div>
                     <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Account Holder</p>
                     <p className="text-sm font-medium mt-1 uppercase">Nexus Demo User</p>
                   </div>
                </div>
             </CardBody>
             {/* Decorative Background Glow */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-[100px]"></div>
          </Card>

          {/* Transactions Table */}
          <Card className="border-gray-100 shadow-sm">
             <div className="p-5 border-b border-gray-50 flex justify-between items-center">
                <h3 className="font-bold text-gray-800 flex items-center gap-2"><History size={18} /> Recent Transactions</h3>
                <button className="text-xs text-primary-600 font-bold hover:underline">View Export</button>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50/50 text-[10px] uppercase font-bold text-gray-400">
                    <tr>
                      <th className="px-6 py-4">Counterparty</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {[
                      { name: 'Ratan Tata (Investment)', amount: '+$150,000', status: 'Completed', color: 'text-green-600' },
                      { name: 'Server Maintenance', amount: '-$1,200', status: 'Pending', color: 'text-gray-900' },
                      { name: 'Seed Round Bonus', amount: '+$50,000', status: 'Completed', color: 'text-green-600' }
                    ].map((tx, i) => (
                      <tr key={i} className="hover:bg-gray-50/30 transition-colors">
                        <td className="px-6 py-4 text-sm font-bold text-gray-800">{tx.name}</td>
                        <td className={`px-6 py-4 text-sm font-black ${tx.color}`}>{tx.amount}</td>
                        <td className="px-6 py-4">
                           <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${tx.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                             {tx.status}
                           </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </Card>
        </div>

        {/* Sidebar Info (Right Side) */}
        <div className="space-y-6">
           <Card className="bg-primary-50 border-primary-100 shadow-none">
              <CardBody className="p-6">
                 <h4 className="font-bold text-primary-900 text-sm">Quick Insights</h4>
                 <p className="text-xs text-primary-700 mt-2 leading-relaxed opacity-80">Your startup has received 3 new investment inquiries this week. Total liquidity is up by 15%.</p>
                 <div className="mt-4 p-4 bg-white rounded-xl flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600"><ArrowUpRight size={20}/></div>
                    <div>
                       <p className="text-[10px] font-bold text-gray-400 uppercase">Monthly Growth</p>
                       <p className="text-lg font-black text-gray-900">+12.4%</p>
                    </div>
                 </div>
              </CardBody>
           </Card>

           <Card className="border-gray-100">
              <CardBody className="p-6 flex flex-col items-center text-center">
                 <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-4"><CheckCircle className="text-primary-600" /></div>
                 <h4 className="font-bold text-sm">Bank Account Linked</h4>
                 <p className="text-xs text-gray-500 mt-1">HBL Bank - Savings Account</p>
                 <Button variant="ghost" className="mt-4 text-[10px] text-primary-600 font-bold uppercase">Manage Banking</Button>
              </CardBody>
           </Card>
        </div>
      </div>

      {/* STRIPE STYLE MODAL (Simulated Funding Flow) */}
      {showTransfer && (
        <div className="fixed inset-0 z-[200] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl animate-in zoom-in duration-300 overflow-hidden">
            <div className="bg-primary-600 p-8 text-white text-center">
              <h3 className="text-xl font-bold tracking-tight">Nexus Capital Transfer</h3>
              <p className="text-primary-100 text-xs mt-1">Secure Investor-to-Entrepreneur Gateway</p>
            </div>
            <div className="p-8 space-y-5">
              <Input label="Recipient Wallet ID" placeholder="e.g. NX-8821-X" className="bg-gray-50 border-none rounded-xl" />
              <Input label="Amount to Transfer" placeholder="$0.00" className="bg-gray-50 border-none rounded-xl font-bold" />
              <div className="pt-4 space-y-2">
                 <Button onClick={() => setShowTransfer(false)} className="w-full py-6 bg-primary-600 text-white rounded-xl font-bold text-md shadow-lg shadow-primary-100">Confirm Transfer</Button>
                 <Button onClick={() => setShowTransfer(false)} variant="ghost" className="w-full text-gray-400">Cancel</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};