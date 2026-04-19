"use client";

import { User, Mail, Shield, Bell, Save } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 font-outfit">Settings</h1>
        <p className="text-gray-500 mt-1">Manage your account and preferences.</p>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 space-y-8">
          {/* Profile Section */}
          <section className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <User size={20} className="text-green-600" /> Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-500">Full Name</label>
                  <input type="text" defaultValue="Saif User" className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium" />
               </div>
               <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-500">Email Address</label>
                  <input type="email" defaultValue="user@example.com" className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium" />
               </div>
            </div>
          </section>

          <hr className="border-gray-50" />

          {/* Preferences */}
          <section className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Bell size={20} className="text-blue-600" /> Notifications
            </h3>
            <div className="space-y-4">
               <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-gray-300 text-green-600 focus:ring-green-500" />
                  <span className="text-gray-700 font-medium">Daily meal reminders</span>
               </label>
               <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-gray-300 text-green-600 focus:ring-green-500" />
                  <span className="text-gray-700 font-medium">Weekly progress summary</span>
               </label>
            </div>
          </section>

          <hr className="border-gray-50" />

          {/* Security */}
          <section className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Shield size={20} className="text-orange-600" /> Security
            </h3>
            <button className="text-green-600 font-bold hover:underline">Change Password</button>
          </section>
        </div>

        <div className="bg-gray-50 p-6 flex justify-end">
           <button className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-800 transition-all">
              <Save size={18} /> Save Changes
           </button>
        </div>
      </div>
    </div>
  );
}
