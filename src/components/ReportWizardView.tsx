import React, { useState } from 'react';
import { ActiveScreen, CivicIssue, IssueCategory, IssueSeverity } from '../types';
import { PRESET_EVIDENCE_PHOTOS } from '../data/mockData';
import { 
  X, 
  Upload, 
  Sparkles, 
  Check, 
  MapPin, 
  Navigation, 
  Camera, 
  ArrowLeft, 
  ArrowRight, 
  AlertTriangle, 
  CheckCircle2, 
  Lightbulb, 
  Trash2, 
  Droplet, 
  Car, 
  Trees, 
  ShieldCheck,
  RotateCw,
  FileCheck
} from 'lucide-react';

interface ReportWizardViewProps {
  onClose: () => void;
  onSubmitIssue: (newIssue: CivicIssue) => void;
  onNavigate: (screen: ActiveScreen) => void;
}

export const ReportWizardView: React.FC<ReportWizardViewProps> = ({
  onClose,
  onSubmitIssue,
  onNavigate
}) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(3); // Defaults to Step 3 for immediate parity with Screen 4!
  
  // Form state
  const [category, setCategory] = useState<IssueCategory>('Road & Infrastructure');
  const [address, setAddress] = useState('1400 Block, Main Road, Northbound Lane');
  const [city, setCity] = useState('Metropolis');
  const [state, setState] = useState('NY');
  const [zip, setZip] = useState('10001');
  const [coordinatesText, setCoordinatesText] = useState('16.5449° N, 81.5212° E');
  const [lat, setLat] = useState(16.5449);
  const [lng, setLng] = useState(81.5212);

  // Photo & AI state
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDQnltlN44P7DgkVf95z_j4U8O4lTOhdeTqDrdlqYYvuCx5VFH-7Z-fi6QP_VlmrigdwcUtL8pc3Ca-0Y-qm1yQUsuPLqNVn7ShNRfE-3xvtO3bgXWCVKzeqNCjY6c9HzD3Rw22a8mv0NyGnoLK7CDRtVIFpFV82ZTgh5diMxlvW54uP5FjvkrF0Ri71eLsCOvzCee_gaJpyPEK0H21Kv_p4CTpfzZoX2z_ssRxU7G_1d0xq1DH1hpGig'
  ]);
  const [aiTag, setAiTag] = useState<string>('Road pothole');
  const [aiConfirmed, setAiConfirmed] = useState(false);
  const [isAnalyzingPhoto, setIsAnalyzingPhoto] = useState(false);

  // Details
  const [title, setTitle] = useState('Large pothole on main road');
  const [description, setDescription] = useState(
    'Deep pothole in the right lane, approximately 2 feet wide. Needs immediate attention as it\'s causing vehicles to swerve.'
  );
  const [severity, setSeverity] = useState<IssueSeverity>('High');
  const [submittedIssueId, setSubmittedIssueId] = useState<string | null>(null);

  // Handle Preset selection
  const handleSelectPreset = (preset: typeof PRESET_EVIDENCE_PHOTOS[0]) => {
    setIsAnalyzingPhoto(true);
    setTimeout(() => {
      setUploadedPhotos([preset.url]);
      setCategory(preset.category);
      setAiTag(preset.aiTag);
      setTitle(preset.detectedTitle);
      setDescription(preset.detectedDescription);
      setSeverity(preset.detectedSeverity);
      setAiConfirmed(false);
      setIsAnalyzingPhoto(false);
    }, 400);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const url = event.target.result as string;
          setUploadedPhotos(prev => [url, ...prev].slice(0, 5));
          setIsAnalyzingPhoto(true);
          setTimeout(() => {
            setAiTag('Detected civic obstruction');
            setIsAnalyzingPhoto(false);
          }, 600);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleApplyAI = () => {
    setAiConfirmed(true);
  };

  const handleSubmit = () => {
    const newId = `CC-${Math.floor(10000 + Math.random() * 9000)}`;
    const newIssue: CivicIssue = {
      id: newId,
      title: title || 'Reported Civic Issue',
      category: category,
      description: description || 'No description provided',
      status: 'Under Review',
      severity: severity,
      reportedDate: 'Today',
      reportedTime: 'Just now',
      reportedBy: {
        name: 'Keerthana M',
        initials: 'KM'
      },
      location: {
        address,
        city,
        state,
        zip,
        lat,
        lng,
        coordinatesText
      },
      images: uploadedPhotos.length > 0 ? uploadedPhotos : [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDQnltlN44P7DgkVf95z_j4U8O4lTOhdeTqDrdlqYYvuCx5VFH-7Z-fi6QP_VlmrigdwcUtL8pc3Ca-0Y-qm1yQUsuPLqNVn7ShNRfE-3xvtO3bgXWCVKzeqNCjY6c9HzD3Rw22a8mv0NyGnoLK7CDRtVIFpFV82ZTgh5diMxlvW54uP5FjvkrF0Ri71eLsCOvzCee_gaJpyPEK0H21Kv_p4CTpfzZoX2z_ssRxU7G_1d0xq1DH1hpGig'
      ],
      affectedCount: 1,
      hasVotedAffected: true,
      isSubscribed: true,
      timeline: [
        {
          id: `t-${Date.now()}`,
          status: 'Under Review',
          title: 'Issue Reported',
          timestamp: 'Just now',
          notes: 'Submitted via CivicConnect Web App.',
          isCurrent: true
        }
      ]
    };

    onSubmitIssue(newIssue);
    setSubmittedIssueId(newId);
  };

  return (
    <div id="report-issue-wizard" className="min-h-screen bg-[#fbf8ff] flex flex-col">
      
      {/* Top Header Bar */}
      <header className="h-16 px-4 sm:px-6 lg:px-8 border-b border-[#c4c5d5] bg-white flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <button
            id="wizard-close-btn"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#f4f2fc] text-[#444653] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-[#00288e] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#00288e] text-[22px]" data-weight="fill">location_city</span>
              CivicConnect
            </span>
            <span className="text-xs text-[#757684] hidden sm:inline">• Report Issue</span>
          </div>
        </div>

        <div className="text-xs font-mono font-semibold text-[#757684]">
          Step {currentStep} of 4
        </div>
      </header>

      {/* Wizard Step Navigation Bar */}
      <div className="bg-[#f4f2fc] border-b border-[#c4c5d5] px-4 sm:px-6 lg:px-8 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
          
          {/* Step 1 */}
          <button
            onClick={() => setCurrentStep(1)}
            className={`flex items-center gap-2 text-xs font-semibold ${
              currentStep >= 1 ? 'text-[#00288e]' : 'text-[#757684]'
            }`}
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              currentStep > 1 ? 'bg-[#00288e] text-white' : currentStep === 1 ? 'bg-[#00288e] text-white' : 'bg-white border border-[#c4c5d5]'
            }`}>
              {currentStep > 1 ? <Check className="w-3.5 h-3.5" /> : '1'}
            </span>
            <span className="hidden sm:inline">1. Category</span>
          </button>

          <div className={`flex-1 h-0.5 ${currentStep > 1 ? 'bg-[#00288e]' : 'bg-[#c4c5d5]'}`}></div>

          {/* Step 2 */}
          <button
            onClick={() => setCurrentStep(2)}
            className={`flex items-center gap-2 text-xs font-semibold ${
              currentStep >= 2 ? 'text-[#00288e]' : 'text-[#757684]'
            }`}
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              currentStep > 2 ? 'bg-[#00288e] text-white' : currentStep === 2 ? 'bg-[#00288e] text-white' : 'bg-white border border-[#c4c5d5]'
            }`}>
              {currentStep > 2 ? <Check className="w-3.5 h-3.5" /> : '2'}
            </span>
            <span className="hidden sm:inline">2. Location</span>
          </button>

          <div className={`flex-1 h-0.5 ${currentStep > 2 ? 'bg-[#00288e]' : 'bg-[#c4c5d5]'}`}></div>

          {/* Step 3 */}
          <button
            onClick={() => setCurrentStep(3)}
            className={`flex items-center gap-2 text-xs font-semibold ${
              currentStep >= 3 ? 'text-[#00288e]' : 'text-[#757684]'
            }`}
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              currentStep > 3 ? 'bg-[#00288e] text-white' : currentStep === 3 ? 'bg-[#00288e] text-white' : 'bg-white border border-[#c4c5d5]'
            }`}>
              {currentStep > 3 ? <Check className="w-3.5 h-3.5" /> : '3'}
            </span>
            <span className="hidden sm:inline">3. Details</span>
          </button>

          <div className={`flex-1 h-0.5 ${currentStep > 3 ? 'bg-[#00288e]' : 'bg-[#c4c5d5]'}`}></div>

          {/* Step 4 */}
          <button
            onClick={() => setCurrentStep(4)}
            className={`flex items-center gap-2 text-xs font-semibold ${
              currentStep === 4 ? 'text-[#00288e]' : 'text-[#757684]'
            }`}
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              currentStep === 4 ? 'bg-[#00288e] text-white' : 'bg-white border border-[#c4c5d5]'
            }`}>
              4
            </span>
            <span className="hidden sm:inline">4. Review</span>
          </button>

        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl mx-auto w-full p-4 sm:p-6 lg:p-8">
        
        {/* STEP 1: CATEGORY SELECTION */}
        {currentStep === 1 && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#1a1b22]">Select Issue Category</h2>
              <p className="text-sm text-[#444653] mt-1">What kind of civic problem are you reporting?</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                { name: 'Road & Infrastructure', icon: 'traffic', desc: 'Potholes, broken pavement, open manholes' },
                { name: 'Street Lighting', icon: 'lightbulb', desc: 'Outages, broken fixtures, flickering lights' },
                { name: 'Sanitation & Waste', icon: 'delete', desc: 'Overflowing bins, illegal dumping, litter' },
                { name: 'Water & Utilities', icon: 'water_drop', desc: 'Leaks, low pressure, broken hydrants' },
                { name: 'Traffic & Signals', icon: 'traffic_jam', desc: 'Broken signals, missing signs, blind spots' },
                { name: 'Parks & Public Spaces', icon: 'park', desc: 'Damaged benches, playground safety, overgrown trees' },
              ].map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => {
                    setCategory(cat.name as IssueCategory);
                    setCurrentStep(2);
                  }}
                  className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${
                    category === cat.name
                      ? 'border-[#00288e] bg-[#dde1ff]/30 ring-2 ring-[#00288e]'
                      : 'border-[#c4c5d5] bg-white hover:border-[#00288e]/60'
                  }`}
                >
                  <div className="p-2.5 rounded-lg bg-[#00288e]/10 text-[#00288e]">
                    <span className="material-symbols-outlined text-[24px]">{cat.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#1a1b22]">{cat.name}</h3>
                    <p className="text-xs text-[#757684] mt-0.5">{cat.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setCurrentStep(2)}
                className="bg-[#00288e] text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#1e40af] flex items-center gap-2"
              >
                <span>Continue to Location</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: LOCATION SELECTION */}
        {currentStep === 2 && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#1a1b22]">Where is the problem located?</h2>
              <p className="text-sm text-[#444653] mt-1">Pinpoint the location or enter the nearest address.</p>
            </div>

            {/* GPS Detection Bar */}
            <div className="flex items-center justify-between p-3 bg-white border border-[#c4c5d5] rounded-xl">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-[#00288e]" />
                <span className="text-xs font-semibold text-[#1a1b22]">GPS Auto-Detection</span>
              </div>
              <button
                onClick={() => {
                  setAddress('1400 Block, Main Road, Northbound Lane');
                  setCoordinatesText('16.5449° N, 81.5212° E');
                }}
                className="text-xs text-[#00288e] font-semibold hover:underline"
              >
                Use Current Location
              </button>
            </div>

            {/* Interactive Map Visual */}
            <div className="relative rounded-xl overflow-hidden h-64 border border-[#c4c5d5] bg-slate-100">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ9fFlu9ZduySrYBkIgjws4diWLIYYy59tvpDWcnsq4_Tj485VKFM7a2Yn9FrPvd7PrDxfhbIXorVL5azGcd1LbOzsgZTVS61X-6be2Vk9zuROk9dBYDaogWPANtX17WByIKoL1hrVbj6bJt9KBL744KKpPXK-gI6RsJxecsLAqnyE8K4CTC87ZpVQW9I6w48vlkf776k6Af5pV12fMgPK2PsMohEhdQYyyFDZbAgTEKBa5zhiZ2DAEQ"
                alt="Map picker"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-8 h-8 bg-[#ba1a1a] text-white rounded-full border-2 border-white shadow-xl flex items-center justify-center animate-bounce">
                  <MapPin className="w-5 h-5" />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 glass-panel px-3 py-1.5 rounded-lg border border-[#c4c5d5] text-xs font-mono text-[#1a1b22]">
                {coordinatesText}
              </div>
            </div>

            {/* Address fields */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#1a1b22] mb-1">Street Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-white border border-[#c4c5d5] rounded-lg p-2.5 text-xs text-[#1a1b22] focus:border-[#00288e] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1a1b22] mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-white border border-[#c4c5d5] rounded-lg p-2.5 text-xs text-[#1a1b22]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1a1b22] mb-1">State</label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full bg-white border border-[#c4c5d5] rounded-lg p-2.5 text-xs text-[#1a1b22]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1a1b22] mb-1">ZIP Code</label>
                  <input
                    type="text"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    className="w-full bg-white border border-[#c4c5d5] rounded-lg p-2.5 text-xs text-[#1a1b22]"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setCurrentStep(1)}
                className="px-4 py-2 text-xs font-semibold text-[#444653] hover:bg-[#f4f2fc] rounded-lg"
              >
                Back
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="bg-[#00288e] text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#1e40af] flex items-center gap-2"
              >
                <span>Continue to Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: DETAILS & PHOTO UPLOAD (SCREEN 4 EXACT REPLICA) */}
        {currentStep === 3 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Form Column (8 cols) */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              <div>
                <h2 className="text-2xl font-bold text-[#1a1b22] tracking-tight">Issue Details</h2>
                <p className="text-xs sm:text-sm text-[#444653] mt-1">
                  Provide clear photos and description to help city operations respond quickly.
                </p>
              </div>

              {/* Photo Upload Evidence Dropzone */}
              <div>
                <label className="block text-xs font-bold text-[#1a1b22] mb-2">Evidence Photos *</label>
                
                <div className="border-2 border-dashed border-[#c4c5d5] hover:border-[#00288e] rounded-xl p-6 bg-white flex flex-col items-center justify-center text-center transition-colors relative cursor-pointer group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  <div className="w-12 h-12 rounded-full bg-[#dde1ff]/60 text-[#00288e] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Camera className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-semibold text-[#1a1b22]">
                    Drag and drop photos here, or <span className="text-[#00288e] underline">browse files</span>
                  </p>
                  <p className="text-[11px] text-[#757684] mt-1">
                    PNG, JPG up to 10MB (Max 5 photos)
                  </p>
                </div>

                {/* Uploaded Photos strip / Presets */}
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-[#757684]">Quick Presets / Attached:</span>
                    {isAnalyzingPhoto && (
                      <span className="text-[11px] font-mono text-[#00288e] flex items-center gap-1">
                        <RotateCw className="w-3 h-3 animate-spin" /> AI Analyzing...
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {PRESET_EVIDENCE_PHOTOS.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className={`flex items-center gap-2 p-1.5 pr-3 rounded-lg border text-xs text-left flex-shrink-0 transition-all ${
                          uploadedPhotos[0] === preset.url
                            ? 'border-[#00288e] bg-[#dde1ff]/40 ring-1 ring-[#00288e]'
                            : 'border-[#c4c5d5] bg-white hover:bg-[#f4f2fc]'
                        }`}
                      >
                        <img src={preset.url} alt={preset.title} className="w-8 h-8 rounded object-cover" />
                        <span className="font-medium text-[#1a1b22] text-[11px]">{preset.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* AI Detection Banner (Exact match!) */}
              <div className="p-4 rounded-xl bg-[#dde1ff]/40 border border-[#dde1ff] flex items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#00288e] text-white flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-0">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#00288e] flex items-center gap-1.5">
                      AI detected: {aiTag}
                      {aiConfirmed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    </p>
                    <p className="text-xs text-[#444653] mt-0.5">
                      We analyzed your photo and pre-filled some details. Please confirm.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleApplyAI}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors flex-shrink-0 ${
                    aiConfirmed
                      ? 'bg-emerald-700 text-white'
                      : 'bg-[#00288e] text-white hover:bg-[#1e40af]'
                  }`}
                >
                  {aiConfirmed ? 'Confirmed ✓' : 'Confirm'}
                </button>
              </div>

              {/* Issue Title Input */}
              <div>
                <label className="block text-xs font-bold text-[#1a1b22] mb-1.5">
                  Issue Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Large pothole on main road"
                  className="w-full bg-white border border-[#c4c5d5] rounded-xl p-3 text-xs sm:text-sm text-[#1a1b22] focus:border-[#00288e] focus:outline-none"
                />
              </div>

              {/* Description Input */}
              <div>
                <label className="block text-xs font-bold text-[#1a1b22] mb-1.5">
                  Description *
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue in detail, its impact, and any safety concerns..."
                  rows={4}
                  className="w-full bg-white border border-[#c4c5d5] rounded-xl p-3 text-xs sm:text-sm text-[#1a1b22] focus:border-[#00288e] focus:outline-none leading-relaxed"
                />
              </div>

              {/* Severity Dropdown */}
              <div>
                <label className="block text-xs font-bold text-[#1a1b22] mb-1.5">
                  Severity *
                </label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value as IssueSeverity)}
                  className="w-full bg-white border border-[#c4c5d5] rounded-xl p-3 text-xs sm:text-sm text-[#1a1b22] focus:border-[#00288e] focus:outline-none font-medium"
                >
                  <option value="Low">Low (Minor inconvenience, no immediate risk)</option>
                  <option value="Medium">Medium (Noticeable issue, should be scheduled)</option>
                  <option value="High">High (Safety hazard, immediate action needed)</option>
                  <option value="Critical">Critical (Immediate public danger, emergency hazard)</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-[#c4c5d5]/60">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-2.5 text-xs font-semibold text-[#444653] hover:bg-[#f4f2fc] rounded-lg transition-colors"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="bg-[#00288e] text-white px-6 py-2.5 rounded-lg font-semibold text-xs sm:text-sm hover:bg-[#1e40af] transition-all flex items-center gap-2 shadow-xs"
                >
                  <span>Continue to Review</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Right Location Summary Sidebar (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="bg-white p-5 rounded-2xl border border-[#c4c5d5] shadow-xs sticky top-24">
                <h3 className="text-sm font-bold text-[#1a1b22] mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#00288e]" />
                  <span>Location Summary</span>
                </h3>

                {/* Mini Map */}
                <div className="relative rounded-xl overflow-hidden h-36 border border-[#c4c5d5] mb-3 bg-slate-100">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ9fFlu9ZduySrYBkIgjws4diWLIYYy59tvpDWcnsq4_Tj485VKFM7a2Yn9FrPvd7PrDxfhbIXorVL5azGcd1LbOzsgZTVS61X-6be2Vk9zuROk9dBYDaogWPANtX17WByIKoL1hrVbj6bJt9KBL744KKpPXK-gI6RsJxecsLAqnyE8K4CTC87ZpVQW9I6w48vlkf776k6Af5pV12fMgPK2PsMohEhdQYyyFDZbAgTEKBa5zhiZ2DAEQ"
                    alt="Location summary map"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-6 h-6 bg-[#ba1a1a] text-white rounded-full border-2 border-white shadow-md flex items-center justify-center">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <p className="font-semibold text-[#1a1b22]">{address}</p>
                  <p className="text-[#757684]">{city}, {state} {zip}</p>
                  <p className="font-mono text-[#00288e] bg-[#eeedf7] px-2 py-1 rounded text-[11px]">
                    {coordinatesText}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="w-full mt-4 text-xs font-semibold text-[#00288e] hover:bg-[#dde1ff]/40 py-2 rounded-lg border border-[#dde1ff] transition-colors"
                >
                  Edit Location
                </button>
              </div>
            </div>

          </div>
        )}

        {/* STEP 4: REVIEW & SUBMIT */}
        {currentStep === 4 && (
          <div className="max-w-2xl mx-auto space-y-6">
            {!submittedIssueId ? (
              <>
                <div>
                  <h2 className="text-2xl font-bold text-[#1a1b22]">Review & Submit</h2>
                  <p className="text-sm text-[#444653] mt-1">Please confirm the details of your civic report.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#c4c5d5] shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#eeedf7]">
                    <span className="text-xs font-semibold text-[#757684]">Category:</span>
                    <span className="text-xs font-bold text-[#00288e]">{category}</span>
                  </div>

                  <div className="pb-3 border-b border-[#eeedf7]">
                    <span className="text-xs font-semibold text-[#757684] block mb-1">Title:</span>
                    <span className="text-sm font-bold text-[#1a1b22]">{title}</span>
                  </div>

                  <div className="pb-3 border-b border-[#eeedf7]">
                    <span className="text-xs font-semibold text-[#757684] block mb-1">Description:</span>
                    <p className="text-xs text-[#444653] leading-relaxed">{description}</p>
                  </div>

                  <div className="flex items-center justify-between pb-3 border-b border-[#eeedf7]">
                    <span className="text-xs font-semibold text-[#757684]">Severity:</span>
                    <span className="text-xs font-bold text-[#ba1a1a] bg-[#ffdad6] px-2 py-0.5 rounded">
                      {severity}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-[#757684] block mb-1">Location:</span>
                    <p className="text-xs font-semibold text-[#1a1b22]">{address}, {city}, {state}</p>
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="px-5 py-2.5 text-xs font-semibold text-[#444653] hover:bg-[#f4f2fc] rounded-lg"
                  >
                    Back to Edit
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="bg-[#00288e] text-white px-8 py-3 rounded-lg font-bold text-sm hover:bg-[#1e40af] transition-all shadow-md active:scale-95"
                  >
                    Submit Report to City Operations
                  </button>
                </div>
              </>
            ) : (
              /* Success confirmation */
              <div className="bg-white p-8 rounded-2xl border border-[#c4c5d5] shadow-lg text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <h2 className="text-2xl font-bold text-[#1a1b22]">Report Successfully Submitted!</h2>
                <p className="text-sm text-[#444653] max-w-md mx-auto">
                  Your issue has been logged into the Municipal Operations system and assigned reference ID <strong className="font-mono text-[#00288e]">{submittedIssueId}</strong>.
                </p>

                <div className="p-4 bg-[#f4f2fc] rounded-xl border border-[#c4c5d5] text-xs space-y-1 max-w-sm mx-auto">
                  <p><strong>Status:</strong> Under Review</p>
                  <p><strong>Assigned To:</strong> City Operations Triage</p>
                  <p><strong>Notifications:</strong> Subscribed for instant status updates</p>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                  <button
                    onClick={() => onNavigate('citizen-dashboard')}
                    className="px-6 py-2.5 bg-[#00288e] text-white rounded-lg text-xs font-semibold hover:bg-[#1e40af]"
                  >
                    View in My Reports
                  </button>
                  <button
                    onClick={() => onNavigate('municipal-ops')}
                    className="px-6 py-2.5 bg-white border border-[#c4c5d5] text-[#1a1b22] rounded-lg text-xs font-semibold hover:bg-[#f4f2fc]"
                  >
                    View in Municipal Ops Queue
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

      </main>

    </div>
  );
};
