import React, { useState, useEffect } from 'react';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Save, Rocket, DollarSign, FileText, Link as LinkIcon } from 'lucide-react';

export const Profile: React.FC = () => {
  const [profile, setProfile] = useState({
    startupName: '',
    tagline: '',
    fundingGoal: '',
    description: '',
    pitchDeckUrl: '' // Naya state field
  });

  // Load existing profile from LocalStorage
  useEffect(() => {
    const savedProfile = localStorage.getItem('startup_profile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('startup_profile', JSON.stringify(profile));
    alert("Startup Profile successfully updated!");
    // Form save hone ke baad dashboard par wapas jane ke liye optional redirect
  };

  return (
    <div className="p-6 max-w-4xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Startup Profile</h1>
        <p className="text-gray-600">Investors will see this information when you connect.</p>
      </div>

      <Card>
        <CardHeader className="border-b">
          <h2 className="text-lg font-medium flex items-center gap-2">
            <Rocket className="text-primary-600" size={20} /> Company Details
          </h2>
        </CardHeader>
        <CardBody className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Startup Name</label>
              <input
                type="text"
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-primary-500 outline-none"
                value={profile.startupName}
                onChange={(e) => setProfile({...profile, startupName: e.target.value})}
                placeholder="e.g. Nexus Tech"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <DollarSign size={14} /> Funding Goal
              </label>
              <input
                type="text"
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-primary-500 outline-none"
                value={profile.fundingGoal}
                onChange={(e) => setProfile({...profile, fundingGoal: e.target.value})}
                placeholder="e.g. $50,000"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
            <input
              type="text"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-primary-500 outline-none"
              value={profile.tagline}
              onChange={(e) => setProfile({...profile, tagline: e.target.value})}
              placeholder="A short one-line pitch"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
              <LinkIcon size={14} /> Pitch Deck Link (Google Drive/Dropbox)
            </label>
            <input
              type="url"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-primary-500 outline-none mb-4"
              value={profile.pitchDeckUrl}
              onChange={(e) => setProfile({...profile, pitchDeckUrl: e.target.value})}
              placeholder="https://drive.google.com/your-pitch-deck"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
              <FileText size={14} /> Startup Description
            </label>
            <textarea
              rows={5}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-primary-500 outline-none"
              value={profile.description}
              onChange={(e) => setProfile({...profile, description: e.target.value})}
              placeholder="Explain your business model and vision..."
            />
          </div>

          <div className="pt-4">
            <Button 
              onClick={handleSave}
              className="w-full md:w-auto"
              leftIcon={<Save size={18} />}
            >
              Save Profile
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};