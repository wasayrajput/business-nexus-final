import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, CircleDollarSign, Building2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { UserRole } from '../../types';

// Milestone 6: Security - Password Strength Component
const PasswordStrengthMeter: React.FC<{ pass: string }> = ({ pass }) => {
  const getStrength = (p: string) => {
    let s = 0;
    if (p.length > 7) s++; 
    if (/[A-Z]/.test(p)) s++; 
    if (/[0-9]/.test(p)) s++; 
    if (/[^A-Za-z0-9]/.test(p)) s++; 
    return s;
  };

  const strength = getStrength(pass);
  const labels = ["Very Weak", "Weak", "Fair", "Strong"];
  const colors = ["bg-gray-200", "bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-green-500"];

  if (!pass) return null;

  return (
    <div className="mt-2 px-1 animate-fade-in">
      <div className="flex gap-1.5 h-1.5">
        {[1, 2, 3, 4].map((step) => (
          <div 
            key={step} 
            className={`flex-1 rounded-full transition-all duration-500 ${step <= strength ? colors[strength] : 'bg-gray-100'}`}
          />
        ))}
      </div>
      <p className="text-[10px] font-bold uppercase tracking-widest mt-1.5 text-gray-400">
        Security: <span className={strength >= 3 ? 'text-green-600 font-black' : 'text-gray-500'}>{labels[strength - 1] || "Very Weak"}</span>
      </p>
    </div>
  );
};

export const RegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('entrepreneur');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setIsLoading(true);
    try {
      await register(name, email, password, role);
      navigate(role === 'entrepreneur' ? '/dashboard/entrepreneur' : '/dashboard/investor');
    } catch (err) {
      setError((err as Error).message);
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Top Logo Section */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="w-12 h-12 bg-primary-600 rounded-md flex items-center justify-center shadow-lg">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
              <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 21V5C16 3.89543 15.1046 3 14 3H10C8.89543 3 8 3.89543 8 5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 tracking-tight">Create your account</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl sm:rounded-2xl sm:px-10 border border-gray-100">
          {error && (
            <div className="mb-4 bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded flex items-start animate-shake">
              <AlertCircle size={18} className="mr-2 mt-0.5" />
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}
          
          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">I am registering as a</label>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" className={`py-3 border rounded-xl flex items-center justify-center font-bold transition-all ${role === 'entrepreneur' ? 'border-primary-600 bg-primary-50 text-primary-700 shadow-sm' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`} onClick={() => setRole('entrepreneur')}><Building2 size={18} className="mr-2" /> Entrepreneur</button>
                <button type="button" className={`py-3 border rounded-xl flex items-center justify-center font-bold transition-all ${role === 'investor' ? 'border-primary-600 bg-primary-50 text-primary-700 shadow-sm' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`} onClick={() => setRole('investor')}><CircleDollarSign size={18} className="mr-2" /> Investor</button>
              </div>
            </div>

            <Input label="Full name" type="text" value={name} onChange={(e) => setName(e.target.value)} required fullWidth startAdornment={<User size={18} />} />
            <Input label="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required fullWidth startAdornment={<Mail size={18} />} />
            
            {/* PASSWORD FIELD WITH METER */}
            <div className="relative">
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                fullWidth
                startAdornment={<Lock size={18} />}
              />
              <PasswordStrengthMeter pass={password} />
            </div>
            
            <Input
              label="Confirm password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              fullWidth
              startAdornment={<Lock size={18} />}
            />
            
            <Button type="submit" fullWidth isLoading={isLoading} className="py-6 rounded-xl text-md font-bold shadow-lg shadow-primary-100">
              Create account
            </Button>
          </form>
          
          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-600 font-medium">
              Already have an account? <Link to="/login" className="text-primary-600 font-bold hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};