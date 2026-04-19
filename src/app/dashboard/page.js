"use client";

import { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { TrendingDown, TrendingUp, History, Plus, Weight, Calendar } from 'lucide-react';

const mockData = [
  { date: 'Apr 12', weight: 82.5 },
  { date: 'Apr 13', weight: 82.2 },
  { date: 'Apr 14', weight: 82.0 },
  { date: 'Apr 15', weight: 81.8 },
  { date: 'Apr 16', weight: 81.9 },
  { date: 'Apr 17', weight: 81.5 },
  { date: 'Apr 18', weight: 81.2 },
];

export default function Dashboard() {
  const [weight, setWeight] = useState('');

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 font-outfit">Progress Dashboard</h1>
          <p className="text-gray-500 mt-1">Keep track of your journey and stay motivated.</p>
        </div>
        <button className="bg-green-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-green-700 transition-all shadow-lg shadow-green-100">
          <Plus size={20} /> Log Weight
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Column */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <History size={20} className="text-green-500" /> Weight Trend (7 Days)
              </h3>
              <div className="flex items-center gap-2 text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full text-sm">
                <TrendingDown size={16} /> -1.3 kg
              </div>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockData}>
                  <defs>
                    <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} domain={['dataMin - 1', 'dataMax + 1']} />
                  <Tooltip 
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                    labelStyle={{fontWeight: 'bold', marginBottom: '4px'}}
                  />
                  <Area type="monotone" dataKey="weight" stroke="#22c55e" strokeWidth={4} fillOpacity={1} fill="url(#colorWeight)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500 shadow-sm">
                  <Weight size={28} />
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium">Starting Weight</p>
                  <p className="text-2xl font-bold text-gray-900">85.0 kg</p>
                </div>
             </div>
             <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 shadow-sm">
                  <Calendar size={28} />
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium">Days Active</p>
                  <p className="text-2xl font-bold text-gray-900">12 Days</p>
                </div>
             </div>
          </div>
        </div>

        {/* Sidebar Log and Motivation */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-gray-900">Quick Log</h3>
            <div className="space-y-4">
               <div>
                  <label className="text-sm font-semibold text-gray-500">Weight Today (kg)</label>
                  <input 
                    type="number" 
                    placeholder="75.5"
                    className="w-full mt-2 px-4 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white transition-all focus:ring-2 focus:ring-green-500 outline-none font-bold"
                  />
               </div>
               <button className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all shadow-xl shadow-gray-200">
                  Save Entry
               </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-green-600 p-8 rounded-[2.5rem] text-white space-y-4 shadow-xl shadow-green-100">
            <TrendingUp size={32} className="opacity-80" />
            <h3 className="text-2xl font-bold">You're doing great!</h3>
            <p className="opacity-90 leading-relaxed">
              You've lost 1.3kg this week. At this rate, you'll reach your target goal in 4 weeks. Keep it up!
            </p>
            <button className="w-full py-3 bg-white/20 backdrop-blur-md rounded-xl font-bold hover:bg-white/30 transition-all">
              View Milestones
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
