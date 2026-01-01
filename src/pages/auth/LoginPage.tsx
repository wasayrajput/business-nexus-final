import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, CircleDollarSign, Building2, LogIn, AlertCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { UserRole } from '../../types';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('entrepreneur');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // Milestone 6: 2FA State
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);

  const { login } = useAuth();
  const navigate = useNavigate();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    
    // Simulate first step of login
    setTimeout(() => {
      setIsLoading(false);
      setShowOTP(true); // Move to 2FA Step
    }, 800);
  };

  const handleVerifyOTP = async () => {
    setIsLoading(true);
    try {
      await login(email, password, role);
      navigate('/dashboard');
    } catch (err) {
      setError("Invalid OTP. Please try again.");
      setIsLoading(false);
    }
  };
  
  const fillDemoCredentials = (userRole: UserRole) => {
    if (userRole === 'entrepreneur') {
      setEmail('sarah@techwave.io');
      setPassword('password123');
    } else {
      setEmail('michael@vcinnovate.com');
      setPassword('password123');
    }
    setRole(userRole);
  };
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="w-12 h-12 bg-primary-600 rounded-md flex items-center justify-center shadow-lg">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-white">
              <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 21V5C16 3.89543 15.1046 3 14 3H10C8.89543 3 8 3.89543 8 5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 tracking-tight">
          {showOTP ? 'Security Check' : 'Sign in to Business Nexus'}
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl sm:rounded-2xl sm:px-10 border border-gray-100">
          
          {error && (
            <div className="mb-4 bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded flex items-start animate-shake">
              <AlertCircle size={18} className="mr-2 mt-0.5" />
              <span className="text-sm font-medium">{error}</span>
            </div>
          )}

          {!showOTP ? (
            /* STEP 1: LOGIN FORM */
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 text-center">I am a</label>
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" className={`py-3 border rounded-xl flex items-center justify-center font-bold transition-all ${role === 'entrepreneur' ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-200 text-gray-400'}`} onClick={() => setRole('entrepreneur')}><Building2 size={18} className="mr-2" /> Entrepreneur</button>
                  <button type="button" className={`py-3 border rounded-xl flex items-center justify-center font-bold transition-all ${role === 'investor' ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-200 text-gray-400'}`} onClick={() => setRole('investor')}><CircleDollarSign size={18} className="mr-2" /> Investor</button>
                </div>
              </div>
              
              <Input label="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required fullWidth startAdornment={<User size={18} />} />
              <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required fullWidth />

              <Button type="submit" fullWidth isLoading={isLoading} leftIcon={<LogIn size={18} />} className="py-6 rounded-xl shadow-lg shadow-primary-50 font-bold">Sign in</Button>
              
              {/* Demo Buttons */}
              <div className="pt-4 border-t border-gray-50 grid grid-cols-2 gap-3">
                <Button variant="outline" onClick={() => fillDemoCredentials('entrepreneur')} className="text-[10px] h-10">Demo Entrepreneur</Button>
                <Button variant="outline" onClick={() => fillDemoCredentials('investor')} className="text-[10px] h-10">Demo Investor</Button>
              </div>
            </form>
          ) : (
            /* STEP 2: OTP MOCKUP (MILESTONE 6) */
            <div className="text-center space-y-6 animate-in zoom-in duration-300">
              <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-2xl mx-auto flex items-center justify-center">
                <ShieldCheck size={32} />
              </div>
              <p className="text-sm text-gray-500">We've sent a code to your registered device. Enter it below to continue.</p>
              
              <div className="flex justify-center gap-3">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    type="text"
                    maxLength={1}
                    className="w-12 h-14 text-center text-xl font-black bg-gray-50 border-2 border-transparent focus:border-primary-500 rounded-xl outline-none"
                    value={digit}
                    onChange={(e) => {
                      const newOtp = [...otp];
                      newOtp[i] = e.target.value;
                      setOtp(newOtp);
                    }}
                  />
                ))}
              </div>

              <Button onClick={handleVerifyOTP} fullWidth isLoading={isLoading} className="py-6 rounded-xl font-bold bg-primary-600 shadow-xl shadow-primary-100">
                Verify & Login <ArrowRight size={18} className="ml-2" />
              </Button>
              <button onClick={() => setShowOTP(false)} className="text-xs text-gray-400 font-bold hover:text-primary-600">Back to Login</button>
            </div>
          )}
          
          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-600 font-medium">Don't have an account? <Link to="/register" className="text-primary-600 font-bold hover:underline">Sign up</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};