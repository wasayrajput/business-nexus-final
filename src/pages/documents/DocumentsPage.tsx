import React, { useState } from 'react';
import { FileText, Upload, Download, Trash2, Share2, Edit3, CheckCircle, Clock } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

// Milestone 4 data with Status Labels
const initialDocuments = [
  { id: 1, name: 'Pitch Deck 2024.pdf', type: 'PDF', size: '2.4 MB', lastModified: '2024-02-15', status: 'Signed' },
  { id: 2, name: 'Financial Projections.xlsx', type: 'Spreadsheet', size: '1.8 MB', lastModified: '2024-02-10', status: 'In Review' },
  { id: 3, name: 'Term_Sheet_V1.pdf', type: 'PDF', size: '3.2 MB', lastModified: '2024-02-05', status: 'Draft' },
];

export const DocumentsPage: React.FC = () => {
  const [isSigning, setIsSigning] = useState(false);
  const [activeDoc, setActiveDoc] = useState<string | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Signed': return <Badge variant="success" className="bg-green-100 text-green-700 border-none">Signed</Badge>;
      case 'In Review': return <Badge variant="warning" className="bg-blue-100 text-blue-700 border-none">In Review</Badge>;
      default: return <Badge variant="secondary" className="bg-gray-100 text-gray-700 border-none">Draft</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in p-4">
      {/* Header */}
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Document Processing Chamber</h1>
          <p className="text-gray-600">Review, Upload, and E-Sign Contracts</p>
        </div>
        <Button leftIcon={<Upload size={18} />} className="bg-primary-600">
          Upload New Document
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar: Status Overview */}
        <Card className="lg:col-span-1 h-fit">
          <CardHeader><h2 className="text-lg font-bold">Document Status</h2></CardHeader>
          <CardBody className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="flex items-center gap-2 text-green-600 font-medium"><CheckCircle size={16}/> Signed</span>
              <span className="bg-green-50 px-2 py-1 rounded font-bold">12</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="flex items-center gap-2 text-blue-600 font-medium"><Clock size={16}/> In Review</span>
              <span className="bg-blue-50 px-2 py-1 rounded font-bold">03</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full mt-4">
              <div className="h-2 bg-primary-500 rounded-full" style={{ width: '70%' }}></div>
            </div>
            <p className="text-[10px] text-gray-400 text-center uppercase font-bold tracking-widest mt-2">70% Completion Rate</p>
          </CardBody>
        </Card>
        
        {/* Document List */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader className="flex justify-between items-center border-b pb-4">
              <h2 className="text-lg font-bold">Recent Files</h2>
            </CardHeader>
            <CardBody className="divide-y divide-gray-50">
              {initialDocuments.map(doc => (
                <div key={doc.id} className="flex items-center justify-between py-4 hover:bg-gray-50/50 px-2 rounded-xl transition-all">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary-50 rounded-xl text-primary-600">
                      <FileText size={24} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gray-900">{doc.name}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-400">{doc.size}</span>
                        <span className="text-gray-200">|</span>
                        {getStatusBadge(doc.status)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {/* E-SIGN BUTTON - Milestone Requirement */}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => { setActiveDoc(doc.name); setIsSigning(true); }}
                      className="border-primary-200 text-primary-600 hover:bg-primary-50"
                    >
                      <Edit3 size={16} className="mr-2" /> E-Sign
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-red-500"><Trash2 size={18} /></Button>
                  </div>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>

      {/* MODAL: E-SIGNATURE PAD (Milestone 4 Requirement) */}
      {isSigning && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl animate-in zoom-in duration-300">
            <div className="p-6 border-b flex justify-between items-center bg-gray-50 rounded-t-3xl">
              <h3 className="font-bold text-gray-800 tracking-tight">E-Signature Chamber</h3>
              <button onClick={() => setIsSigning(false)} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
            </div>
            
            <div className="p-8">
              <p className="text-sm text-gray-500 mb-6 font-medium uppercase tracking-wider">Signing Document: <span className="text-primary-600">{activeDoc}</span></p>
              
              {/* Document Preview Mockup */}
              <div className="w-full h-40 bg-slate-50 border border-slate-100 rounded-xl p-4 mb-8 overflow-hidden relative">
                <div className="space-y-2 opacity-20">
                  <div className="h-2 bg-slate-400 w-full rounded"></div>
                  <div className="h-2 bg-slate-400 w-5/6 rounded"></div>
                  <div className="h-2 bg-slate-400 w-4/6 rounded"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center font-bold text-slate-300 uppercase tracking-[0.2em] pointer-events-none">PDF Preview Mode</div>
              </div>

              {/* Signature Pad Mockup */}
              <div className="space-y-3">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Draw your signature below</label>
                <div className="w-full h-40 bg-white border-2 border-dashed border-primary-200 rounded-2xl flex items-center justify-center cursor-crosshair hover:bg-primary-50/30 transition-all relative group">
                  <p className="text-primary-300 group-hover:hidden transition-all">Click and hold to sign...</p>
                  <Edit3 size={40} className="text-primary-100 absolute" />
                </div>
              </div>

              <div className="flex gap-4 mt-8">
                <Button onClick={() => setIsSigning(false)} variant="ghost" className="flex-1 py-6 rounded-xl">Discard</Button>
                <Button onClick={() => setIsSigning(false)} className="flex-1 py-6 rounded-xl bg-primary-600 shadow-lg shadow-primary-200">Confirm & Sign</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};