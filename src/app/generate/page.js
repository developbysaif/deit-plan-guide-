"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calculator, ArrowRight, User, Scale, Ruler, Activity, Target } from 'lucide-react';

export default function GeneratePlan() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    weight: '',
    height: '',
    age: '',
    gender: 'male',
    goal: 'maintain',
    activityLevel: 'sedentary',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save to local storage for now (or pass via URL state)
    localStorage.setItem('dietFormData', JSON.stringify(formData));
    router.push('/result');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-2xl mx-auto py-10 space-y-8 text-white">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-gray-900 font-outfit">Calculate Your Plan</h1>
        <p className="text-gray-500">Enter your details below to generate a nutritionist-approved plan.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-2xl shadow-green-100 space-y-6 text-gray-900">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Weight */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Scale size={16} /> Weight (kg)
            </label>
            <input
              required
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="70"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
            />
          </div>

          {/* Height */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Ruler size={16} /> Height (cm)
            </label>
            <input
              required
              type="number"
              name="height"
              value={formData.height}
              onChange={handleChange}
              placeholder="175"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
            />
          </div>

          {/* Age */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <User size={16} /> Age
            </label>
            <input
              required
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="25"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
            />
          </div>

          {/* Gender */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <User size={16} /> Gender
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all appearance-none bg-white"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
        </div>

        {/* Goal */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <Target size={16} /> What is your goal?
          </label>
          <div className="grid grid-cols-3 gap-3">
            {['lose', 'maintain', 'gain'].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setFormData({ ...formData, goal: g })}
                className={`py-3 rounded-xl border font-medium capitalize transition-all ${
                  formData.goal === g
                    ? 'bg-green-600 border-green-600 text-white shadow-lg shadow-green-100'
                    : 'bg-white border-gray-100 text-gray-500 hover:border-green-200'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Activity Level */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <Activity size={16} /> Activity Level
          </label>
          <select
            name="activityLevel"
            value={formData.activityLevel}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all appearance-none bg-white font-medium"
          >
            <option value="sedentary">Sedentary (Office job, little exercise)</option>
            <option value="light">Lightly Active (1-3 days/week)</option>
            <option value="moderate">Moderately Active (3-5 days/week)</option>
            <option value="active">Very Active (6-7 days/week)</option>
            <option value="extra">Extra Active (Physical labor / Professional athlete)</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-4 rounded-2xl font-bold text-lg hover:shadow-xl hover:shadow-green-200 transition-all flex items-center justify-center gap-2 mt-8"
        >
          <Calculator size={20} /> Generate Plan <ArrowRight size={20} />
        </button>
      </form>
    </div>
  );
}
