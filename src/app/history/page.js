"use client";

import { useEffect, useState } from 'react';
import { Calendar, Apple, ArrowRight, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function HistoryPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPlans() {
      try {
        const res = await fetch('/api/plans');
        const data = await res.json();
        if (data.success) {
          setPlans(data.plans);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchPlans();
  }, []);

  if (loading) return <div className="text-center py-20 text-gray-500">Loading history...</div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 font-outfit">Your History</h1>
        <p className="text-gray-500 mt-1">Revisit your past diet plans and track changes.</p>
      </div>

      {plans.length === 0 ? (
        <div className="bg-white p-20 rounded-[2.5rem] border border-gray-100 text-center space-y-4">
          <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 mx-auto">
             <Apple size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-900">No plans saved yet.</h3>
          <p className="text-gray-500">Generate your first plan to see it here.</p>
          <Link href="/generate" className="inline-block bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-all">
             Start Now
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans.map((plan) => (
            <div key={plan._id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-400">
                  <Calendar size={14} />
                  {new Date(plan.createdAt).toLocaleDateString()}
                </div>
                <button className="text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
              <h3 className="text-xl font-bold text-gray-900 capitalize">{plan.goal} Plan</h3>
              <div className="mt-4 flex gap-4">
                <div className="bg-green-50 px-3 py-1 rounded-lg">
                  <span className="text-xs text-green-600 font-bold uppercase tracking-wider">Calories</span>
                  <p className="text-lg font-bold text-gray-900">{plan.calories}</p>
                </div>
                <div className="bg-blue-50 px-3 py-1 rounded-lg">
                  <span className="text-xs text-blue-600 font-bold uppercase tracking-wider">Weight</span>
                  <p className="text-lg font-bold text-gray-900">{plan.weight} kg</p>
                </div>
              </div>
              <Link
                href={`/result?id=${plan._id}`}
                className="mt-6 w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl group-hover:bg-green-600 group-hover:text-white transition-all text-gray-600 font-semibold"
              >
                View Full Details <ArrowRight size={18} />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
