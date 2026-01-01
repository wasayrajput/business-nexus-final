import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Users, Bell, Calendar, TrendingUp, AlertCircle, PlusCircle, Trash2, MessageSquare, DollarSign } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { InvestorCard } from '../../components/investor/InvestorCard';
import { useAuth } from '../../context/AuthContext';
import { CollaborationRequest } from '../../types';
import { investors } from '../../data/users';

export const EntrepreneurDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [collaborationRequests, setCollaborationRequests] = useState<CollaborationRequest[]>([]);
  const [recommendedInvestors, setRecommendedInvestors] = useState(investors.slice(0, 3));
  const [notificationCount, setNotificationCount] = useState(0);
  const [sentRequests, setSentRequests] = useState<number[]>([]);
  const [meetingCount, setMeetingCount] = useState(0);
  const [isProfileComplete, setIsProfileComplete] = useState(false);
  const [totalInvestment, setTotalInvestment] = useState(0); // NEW: State for deals total

  const updateDashboardData = () => {
    // 1. Meetings count
    const savedMeetings = localStorage.getItem('user_meetings');
    if (savedMeetings) {
      setMeetingCount(JSON.parse(savedMeetings).length);
    }

    // 2. NEW: Calculate Total Investment from Deals
    const savedDeals = localStorage.getItem('business_nexus_deals');
    if (savedDeals) {
      const deals = JSON.parse(savedDeals);
      const total = deals.reduce((acc: number, deal: any) => {
        // Amount se '$' aur 'M' hata kar number mein convert karna
        const val = parseFloat(deal.amount.replace(/[^0-9.]/g, '')) || 0;
        return acc + val;
      }, 0);
      setTotalInvestment(total);
    }

    // 3. Profile Alert Logic
    const savedProfile = localStorage.getItem('startup_profile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      if (profile.startupName && profile.description) {
        setIsProfileComplete(true);
      } else {
        setIsProfileComplete(false);
      }
    } else {
      setIsProfileComplete(false);
    }
  };

  useEffect(() => {
    updateDashboardData();
    // Listen for storage changes (jab dusre page par deal add ho)
    window.addEventListener('storage', updateDashboardData);
    window.addEventListener('focus', updateDashboardData);
    return () => {
      window.removeEventListener('storage', updateDashboardData);
      window.removeEventListener('focus', updateDashboardData);
    };
  }, []);

  if (!user) return null;

  const connectionsCount = collaborationRequests.filter(req => req.status === 'accepted').length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome, {user.name}</h1>
          <p className="text-gray-600">Here's what's happening with your startup today</p>
        </div>
        <Link to="/investors">
          <Button leftIcon={<PlusCircle size={18} />}>Find Investors</Button>
        </Link>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-primary-50 border border-primary-100">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-primary-100 rounded-full mr-4">
                <Bell size={20} className="text-primary-700" />
              </div>
              <div>
                <p className="text-sm font-medium text-primary-700">New Alerts</p>
                <h3 className="text-xl font-semibold text-primary-900">{notificationCount}</h3>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-secondary-50 border border-secondary-100">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-secondary-100 rounded-full mr-4">
                <Users size={20} className="text-secondary-700" />
              </div>
              <div>
                <p className="text-sm font-medium text-secondary-700">Connections</p>
                <h3 className="text-xl font-semibold text-secondary-900">{connectionsCount}</h3>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="bg-accent-50 border border-accent-100">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-accent-100 rounded-full mr-4">
                <Calendar size={20} className="text-accent-700" />
              </div>
              <div>
                <p className="text-sm font-medium text-accent-700">Meetings</p>
                <h3 className="text-xl font-semibold text-accent-900">{meetingCount}</h3>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* UPDATED: Total Investment Card linked to Deals */}
        <Card className="bg-green-50 border border-green-100">
          <CardBody>
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full mr-4">
                <DollarSign size={20} className="text-green-700" />
              </div>
              <div>
                <p className="text-sm font-medium text-green-700">Total Funding</p>
                <h3 className="text-xl font-semibold text-green-900">${totalInvestment.toFixed(1)}M</h3>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* YELLOW PROFILE ALERT */}
      {!isProfileComplete && (
        <Card className="bg-yellow-50 border-yellow-200 border-l-4 shadow-sm">
          <CardBody className="flex flex-col md:flex-row items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-full">
                <AlertCircle className="text-yellow-600" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-yellow-800">Complete Your Startup Profile</h4>
                <p className="text-sm text-yellow-700">Investors need to see your vision and funding goals before connecting.</p>
              </div>
            </div>
            <Link to="/profile">
              <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700 border-none text-white font-bold px-6">
                Complete Now
              </Button>
            </Link>
          </CardBody>
        </Card>
      )}

      {/* Main Grid: Meetings & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
           <Card>
            <CardHeader className="flex justify-between items-center border-b border-gray-100">
              <h2 className="text-lg font-medium text-gray-900">Upcoming Meetings Schedule</h2>
              <Calendar size={18} className="text-primary-600" />
            </CardHeader>
            <CardBody>
              {meetingCount > 0 ? (
                <div className="space-y-3">
                  {JSON.parse(localStorage.getItem('user_meetings') || '[]').map((meeting: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border-l-4 border-primary-500">
                      <div>
                        <p className="font-semibold text-gray-800">{meeting.title}</p>
                        <p className="text-sm text-gray-500">{meeting.start}</p>
                      </div>
                      <button onClick={() => {
                        const saved = JSON.parse(localStorage.getItem('user_meetings') || '[]');
                        const filtered = saved.filter((_: any, i: number) => i !== index);
                        localStorage.setItem('user_meetings', JSON.stringify(filtered));
                        updateDashboardData();
                      }} className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-all">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                   <p className="text-gray-500">No meetings scheduled. Start by connecting with investors!</p>
                </div>
              )}
            </CardBody>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader className="border-b border-gray-100">
              <h2 className="text-lg font-medium text-gray-900">Recommended Investors</h2>
            </CardHeader>
            <CardBody className="space-y-4">
              {recommendedInvestors.map(investor => {
                const isAlreadySent = sentRequests.includes(investor.id);
                return (
                  <div key={investor.id} className="p-3 bg-white rounded-lg border border-gray-100 shadow-sm space-y-3">
                    <InvestorCard investor={investor} showActions={false} />
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => {
                          if (!isAlreadySent) {
                            const newRequest: CollaborationRequest = {
                              id: `req-${Date.now()}`,
                              fromUserId: user.id,
                              toUserId: investor.id,
                              status: 'accepted',
                              type: 'investor',
                              createdAt: new Date().toISOString()
                            };
                            setCollaborationRequests(prev => [...prev, newRequest]);
                            setSentRequests(prev => [...prev, investor.id]);
                          }
                        }}
                        className={`w-full py-2 rounded-md text-xs font-bold transition-all ${
                          isAlreadySent ? 'bg-green-100 text-green-700' : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                        disabled={isAlreadySent}
                      >
                        {isAlreadySent ? '✓ Connected' : 'Connect'}
                      </button>
                      {isAlreadySent && (
                        <button
                          onClick={() => navigate(`/chat/${investor.id}`)} 
                          className="flex items-center justify-center gap-1 text-xs text-blue-600 font-bold py-1.5 w-full border border-blue-100 rounded-md bg-blue-50 hover:bg-blue-100"
                        >
                          <MessageSquare size={14} /> Start Chat
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};