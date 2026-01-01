import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, PieChart, Filter, Search, PlusCircle, Check, X, Bell } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { EntrepreneurCard } from '../../components/entrepreneur/EntrepreneurCard';
import { useAuth } from '../../context/AuthContext';
import { entrepreneurs } from '../../data/users';

export const InvestorDashboard: React.FC = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  
  // Dummy Received Requests (Entrepreneur ne jo bheji hain)
  const [receivedRequests, setReceivedRequests] = useState([
    { id: 'r1', entrepreneurName: 'Arjun Mehta', startup: 'TechWave AI', message: 'Interested in Seed round' },
    { id: 'r2', entrepreneurName: 'Sara Khan', startup: 'EcoFuel', message: 'Looking for strategic partner' }
  ]);

  if (!user) return null;

  const handleRequestAction = (id: string, action: 'accept' | 'reject') => {
    // Real app mein yahan API call hogi, abhi hum list se remove kar rahe hain
    setReceivedRequests(prev => prev.filter(req => req.id !== id));
    alert(`Request ${action === 'accept' ? 'Accepted' : 'Rejected'}`);
  };

  const filteredEntrepreneurs = entrepreneurs.filter(entrepreneur => {
    const matchesSearch = searchQuery === '' || 
      entrepreneur.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entrepreneur.startupName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesIndustry = selectedIndustries.length === 0 || 
      selectedIndustries.includes(entrepreneur.industry);
    
    return matchesSearch && matchesIndustry;
  });

  const industries = Array.from(new Set(entrepreneurs.map(e => e.industry)));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Investor Dashboard</h1>
          <p className="text-gray-600">Review requests and discover new opportunities</p>
        </div>
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-blue-50 border border-blue-100">
          <CardBody className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full mr-4 text-blue-700"><Bell size={20} /></div>
            <div>
              <p className="text-sm font-medium text-blue-700">New Requests</p>
              <h3 className="text-xl font-semibold text-blue-900">{receivedRequests.length}</h3>
            </div>
          </CardBody>
        </Card>
        
        <Card className="bg-primary-50 border border-primary-100">
          <CardBody className="flex items-center">
            <div className="p-3 bg-primary-100 rounded-full mr-4 text-primary-700"><Users size={20} /></div>
            <div>
              <p className="text-sm font-medium text-primary-700">Available Startups</p>
              <h3 className="text-xl font-semibold text-primary-900">{entrepreneurs.length}</h3>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-accent-50 border border-accent-100">
          <CardBody className="flex items-center">
            <div className="p-3 bg-accent-100 rounded-full mr-4 text-accent-700"><PieChart size={20} /></div>
            <div>
              <p className="text-sm font-medium text-accent-700">Portfolio</p>
              <h3 className="text-xl font-semibold text-accent-900">4</h3>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* NEW: RECEIVED REQUESTS SECTION */}
      {receivedRequests.length > 0 && (
        <Card className="border-l-4 border-yellow-400">
          <CardHeader>
            <h2 className="text-lg font-bold flex items-center gap-2">
              Pending Collaboration Requests
              <Badge variant="warning">{receivedRequests.length}</Badge>
            </h2>
          </CardHeader>
          <CardBody className="space-y-3">
            {receivedRequests.map(req => (
              <div key={req.id} className="flex flex-col md:flex-row items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100 gap-4">
                <div>
                  <h4 className="font-bold text-gray-900">{req.entrepreneurName}</h4>
                  <p className="text-sm text-primary-600 font-medium">{req.startup}</p>
                  <p className="text-xs text-gray-500 mt-1 italic">"{req.message}"</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => handleRequestAction(req.id, 'accept')} className="bg-green-600 hover:bg-green-700 text-white border-none">
                    <Check size={16} className="mr-1" /> Accept
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleRequestAction(req.id, 'reject')} className="text-red-600 border-red-200 hover:bg-red-50">
                    <X size={16} className="mr-1" /> Decline
                  </Button>
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      )}

      {/* Discover Section (Aapka purana filter wala part) */}
      <div className="space-y-4 pt-4 border-t">
        <h2 className="text-xl font-bold text-gray-900">Discover New Startups</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <Input 
            placeholder="Search startups..." 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
            startAdornment={<Search size={18} />}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEntrepreneurs.map(entrepreneur => (
            <EntrepreneurCard key={entrepreneur.id} entrepreneur={entrepreneur} />
          ))}
        </div>
      </div>
    </div>
  );
};