import React, { useState, useEffect } from 'react';
import { Send, User, Search, Phone, Video, Info, PhoneOff, Mic, MicOff, VideoOff, Maximize2, X } from 'lucide-react';
import { Card, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Avatar } from '../../components/ui/Avatar';

export const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'other', text: 'Hi! I saw your startup pitch. Can we discuss the equity?', time: '10:00 AM' },
    { id: 2, sender: 'me', text: 'Sure! I would love to explain our model.', time: '10:05 AM' },
  ]);
  const [newMessage, setNewMessage] = useState('');
  
  // Call States
  const [isCalling, setIsCalling] = useState(false);
  const [callTimer, setCallTimer] = useState("Connecting...");
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  // Call Timer Simulation
  useEffect(() => {
    let interval: any;
    if (isCalling) {
      setCallTimer("Connecting...");
      const timeout = setTimeout(() => {
        let seconds = 0;
        interval = setInterval(() => {
          seconds++;
          const mins = Math.floor(seconds / 60);
          const secs = seconds % 60;
          setCallTimer(`${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`);
        }, 1000);
      }, 2000);
      return () => {
        clearTimeout(timeout);
        clearInterval(interval);
      };
    }
  }, [isCalling]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg = {
      id: Date.now(),
      sender: 'me',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, msg]);
    setNewMessage('');
  };

  return (
    <div className="flex h-[calc(100vh-150px)] bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200 relative">
      
      {/* Sidebar - Contacts List */}
      <div className="w-1/3 border-r border-gray-100 bg-gray-50/50 flex flex-col hidden md:flex">
        <div className="p-4 border-b bg-white">
          <Input placeholder="Search messages..." startAdornment={<Search size={18} />} fullWidth />
        </div>
        <div className="overflow-y-auto flex-1">
          {['TechWave AI (Arjun)', 'EcoFuel (Sara)', 'Global Health'].map((contact, i) => (
            <div key={i} className={`p-4 flex items-center gap-3 cursor-pointer hover:bg-white border-b border-gray-50 ${i === 0 ? 'bg-white' : ''}`}>
              <Avatar src={`https://i.pravatar.cc/150?u=${i + 10}`} />
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm text-gray-900 truncate">{contact}</h4>
                <p className="text-xs text-gray-500 truncate">Online</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="p-4 border-b flex justify-between items-center shadow-sm z-10">
          <div className="flex items-center gap-3">
            <Avatar src="https://i.pravatar.cc/150?u=10" />
            <div>
              <h3 className="font-bold text-gray-900">TechWave AI (Arjun)</h3>
              <p className="text-xs text-green-500 font-medium flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Online
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => setIsCalling(true)} variant="ghost" size="sm" className="text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-full">
              <Phone size={20} />
            </Button>
            <Button onClick={() => setIsCalling(true)} variant="ghost" size="sm" className="text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-full">
              <Video size={20} />
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-500 rounded-full"><Info size={20} /></Button>
          </div>
        </div>

        {/* Messages Section */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] p-3 rounded-2xl text-sm shadow-sm ${
                msg.sender === 'me' 
                  ? 'bg-primary-600 text-white rounded-tr-none' 
                  : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
              }`}>
                {msg.text}
                <p className={`text-[10px] mt-1 ${msg.sender === 'me' ? 'text-primary-100' : 'text-gray-400'}`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSendMessage} className="p-4 border-t bg-white flex gap-2">
          <Input 
            placeholder="Type your message..." 
            className="flex-1" 
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <Button type="submit" className="bg-primary-600 rounded-xl px-5">
            <Send size={18} />
          </Button>
        </form>
      </div>

      {/* --- DUMMY CALL OVERLAY (THE NEXUS SIMULATION) --- */}
      {isCalling && (
        <div className="absolute inset-0 z-[100] bg-slate-950 flex flex-col animate-in fade-in duration-300">
          
          {/* Main Video Screen */}
          <div className="flex-1 relative flex items-center justify-center">
            {/* Background Branding */}
            <div className="absolute top-8 left-8 flex items-center gap-2 opacity-40">
               <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
               <span className="text-[10px] text-white font-bold tracking-widest uppercase">Secure Nexus Connection</span>
            </div>

            {/* Remote User Dummy Frame */}
            <div className="text-center">
              <div className="w-32 h-32 bg-primary-500/10 rounded-full mx-auto border-2 border-primary-500/30 flex items-center justify-center backdrop-blur-3xl mb-4 shadow-2xl">
                <User size={64} className="text-primary-400" />
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">TechWave AI (Arjun)</h2>
              <p className="text-primary-400 font-mono text-sm mt-1">{callTimer}</p>
            </div>

            {/* Local Video Preview (Selfie Cam) */}
            <div className="absolute bottom-10 right-10 w-40 h-56 bg-slate-900 rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex items-center justify-center group">
                <div className="text-[10px] text-slate-600 font-bold uppercase group-hover:text-slate-400 transition-colors">Your Camera</div>
                <div className="absolute top-3 right-3 p-1.5 bg-black/40 rounded-lg backdrop-blur-md">
                  <Maximize2 size={12} className="text-white/60" />
                </div>
            </div>
          </div>

          {/* Call Controls Bar */}
          <div className="h-32 bg-slate-900/50 backdrop-blur-2xl border-t border-white/5 flex items-center justify-center gap-8 pb-4">
            <button 
              onClick={() => setIsMuted(!isMuted)} 
              className={`p-4 rounded-full transition-all ${isMuted ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'bg-white/5 text-white hover:bg-white/10'}`}
            >
              {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
            </button>

            <button 
              onClick={() => setIsCalling(false)} 
              className="p-6 bg-red-600 hover:bg-red-700 text-white rounded-2xl shadow-2xl shadow-red-600/30 transform hover:scale-105 active:scale-95 transition-all"
            >
              <PhoneOff size={32} />
            </button>

            <button 
              onClick={() => setIsVideoOff(!isVideoOff)} 
              className={`p-4 rounded-full transition-all ${isVideoOff ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'bg-white/5 text-white hover:bg-white/10'}`}
            >
              {isVideoOff ? <VideoOff size={24} /> : <Video size={24} />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};