import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { EntrepreneurDashboard } from './EntrepreneurDashboard';
import { InvestorDashboard } from './InvestorDashboard';

export const DashboardSelector: React.FC = () => {
  const { user } = useAuth();

  // Yahan hum check kar rahe hain ke investor hai ya nahi
  if (user?.role === 'investor') {
    return <InvestorDashboard />;
  }

  // Baqi sab ke liye entrepreneur dashboard
  return <EntrepreneurDashboard />;
};