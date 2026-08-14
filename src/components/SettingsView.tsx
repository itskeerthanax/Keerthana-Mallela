import React, { useState } from 'react';
import { ActiveScreen } from '../types';
import { Settings, ArrowLeft, Bell, Shield, User, Smartphone, Check } from 'lucide-react';

interface SettingsViewProps {
  onNavigate: (screen: ActiveScreen) => void;
  userRole: 'citizen' | 'staff';
  onToggleRole: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  onNavigate,
  userRole,
  onToggleRole
}) => {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [district, setDistrict] = useState('Ward 4 (Northbound)');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div id="settings-view" className="w-full max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
      
      <div>
        <button
          onClick={() => onNavigate(userRole === 'staff' ? 'municipal-ops' : 'citizen-dashboard')}
          className="text-xs font-semibold text-[#00288e] flex items-center gap-1 mb-1 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </button>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1b22] tracking-tight">
          Account & Portal Settings
        </h1>
        <p className="text-xs sm:text-sm text-[#757684]">
          Manage your notification preferences, district subscriptions, and view permissions
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-[#c4c5d5] shadow-xs space-y-6">
        
        {/* Active Role Switcher */}
        <div>
          <h2 className="text-sm font-bold text-[#1a1b22] mb-1">Active Experience Role</h2>
          <p className="text-xs text-[#757684] mb-3">
            Toggle between Citizen Reporting mode and Municipal Operations Staff interface
          </p>
          <div className="flex gap-3">
            <button
              onClick={onToggleRole}
              className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
                userRole === 'citizen'
                  ? 'bg-[#00288e] text-white border-[#00288e]'
                  : 'bg-[#f4f2fc] text-[#444653] border-[#c4c5d5]'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Citizen View (Keerthana)</span>
            </button>

            <button
              onClick={onToggleRole}
              className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
                userRole === 'staff'
                  ? 'bg-[#00288e] text-white border-[#00288e]'
                  : 'bg-[#f4f2fc] text-[#444653] border-[#c4c5d5]'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Staff Ops (Officer Mercer)</span>
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="pt-4 border-t border-[#eeedf7]">
          <h2 className="text-sm font-bold text-[#1a1b22] mb-3 flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#00288e]" />
            <span>Notification Preferences</span>
          </h2>
          <div className="space-y-3">
            <label className="flex items-center justify-between cursor-pointer p-3 bg-[#fbf8ff] rounded-xl border border-[#eeedf7]">
              <div>
                <p className="text-xs font-semibold text-[#1a1b22]">Instant Email Alerts for Subscribed Issues</p>
                <p className="text-[11px] text-[#757684]">Receive status updates when crews start or complete repairs</p>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-4 h-4 text-[#00288e] rounded"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer p-3 bg-[#fbf8ff] rounded-xl border border-[#eeedf7]">
              <div>
                <p className="text-xs font-semibold text-[#1a1b22]">SMS Urgent Neighborhood Safety Alerts</p>
                <p className="text-[11px] text-[#757684]">Receive notices for critical road closures or water shutoffs</p>
              </div>
              <input
                type="checkbox"
                checked={smsAlerts}
                onChange={(e) => setSmsAlerts(e.target.checked)}
                className="w-4 h-4 text-[#00288e] rounded"
              />
            </label>
          </div>
        </div>

        {/* Primary District */}
        <div className="pt-4 border-t border-[#eeedf7]">
          <label className="block text-xs font-bold text-[#1a1b22] mb-1.5">Default Neighborhood Ward</label>
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="w-full bg-[#fbf8ff] border border-[#c4c5d5] rounded-xl p-2.5 text-xs text-[#1a1b22]"
          >
            <option value="Ward 4 (Northbound)">Ward 4 (Northbound - Main Road Corridor)</option>
            <option value="Ward 2 (Downtown & Commercial)">Ward 2 (Downtown & Commercial)</option>
            <option value="Ward 6 (Harbor & Industrial)">Ward 6 (Harbor & Industrial)</option>
            <option value="Ward 8 (West Residential)">Ward 8 (West Residential)</option>
          </select>
        </div>

        {/* Save Button */}
        <div className="pt-4 border-t border-[#eeedf7] flex items-center justify-between">
          {savedSuccess ? (
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
              <Check className="w-4 h-4" /> Preferences saved successfully
            </span>
          ) : (
            <span></span>
          )}

          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-[#00288e] text-white text-xs font-bold rounded-lg hover:bg-[#1e40af] transition-colors"
          >
            Save Settings
          </button>
        </div>

      </div>

    </div>
  );
};
