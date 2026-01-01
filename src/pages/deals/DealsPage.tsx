import React, { useState, useEffect } from 'react';
import { Plus, Trash2, DollarSign, Briefcase, Calendar } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardBody } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';

export const DealsPage: React.FC = () => {
  const [deals, setDeals] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newDeal, setNewDeal] = useState({ investor: '', amount: '', startup: '' });

  useEffect(() => {
    const savedDeals = localStorage.getItem('business_nexus_deals');
    if (savedDeals) setDeals(JSON.parse(savedDeals));
  }, []);

  const handleSaveDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeal.investor || !newDeal.amount) return;
    const updatedDeals = [{ ...newDeal, id: Date.now(), date: new Date().toLocaleDateString('en-GB') }, ...deals];
    setDeals(updatedDeals);
    localStorage.setItem('business_nexus_deals', JSON.stringify(updatedDeals));
    setNewDeal({ investor: '', amount: '', startup: '' });
    setShowForm(false);
  };

  const handleDelete = (id: number) => {
    const filtered = deals.filter(d => d.id !== id);
    setDeals(filtered);
    localStorage.setItem('business_nexus_deals', JSON.stringify(filtered));
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-8">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 pb-6 gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Funding Rounds</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your investment history and capital records.</p>
        </div>
        <Button 
          onClick={() => setShowForm(!showForm)} 
          className={`rounded-lg px-5 py-2.5 text-sm font-medium transition-all ${showForm ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' : 'bg-blue-600 text-white shadow-sm'}`}
        >
          {showForm ? 'Dismiss' : '+ Log New Deal'}
        </Button>
      </div>

      {/* Decent Form Section */}
      {showForm && (
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm animate-fade-in">
          <form onSubmit={handleSaveDeal} className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Input label="Lead Investor" value={newDeal.investor} onChange={e => setNewDeal({...newDeal, investor: e.target.value})} placeholder="Name" />
            <Input label="Amount Secured" value={newDeal.amount} onChange={e => setNewDeal({...newDeal, amount: e.target.value})} placeholder="e.g. $1M" />
            <Input label="Target Company" value={newDeal.startup} onChange={e => setNewDeal({...newDeal, startup: e.target.value})} placeholder="Startup Name" />
            <div className="md:col-span-3 flex justify-end pt-2">
              <Button type="submit" className="bg-gray-900 text-white rounded-lg px-8">Confirm Entry</Button>
            </div>
          </form>
        </div>
      )}

      {/* Decent List View */}
      <div className="space-y-4">
        {deals.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-100">
            <p className="text-gray-400 text-sm italic">No entries found in the ledger.</p>
          </div>
        ) : (
          deals.map(deal => (
            <div key={deal.id} className="bg-white border border-gray-100 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between hover:border-blue-200 transition-all shadow-sm">
              <div className="flex items-center gap-5 w-full md:w-auto">
                <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400 border border-gray-100">
                  <Briefcase size={20} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">{deal.investor}</h3>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-xs text-blue-600 font-medium">{deal.startup}</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-[11px] text-gray-400 flex items-center gap-1"><Calendar size={12}/> {deal.date}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between w-full md:w-auto gap-10 mt-4 md:mt-0 border-t md:border-t-0 pt-4 md:pt-0">
                <div className="text-right">
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-0.5">Capital</p>
                  <p className="text-lg font-bold text-gray-900 font-mono tracking-tight">{deal.amount}</p>
                </div>
                <button 
                  onClick={() => handleDelete(deal.id)} 
                  className="text-gray-300 hover:text-red-500 p-2 transition-colors"
                  title="Remove Entry"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};