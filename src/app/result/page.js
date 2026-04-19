"use client";

import { useEffect, useState, useRef } from 'react';
import { calculateBMR, calculateTDEE, calculateTargetCalories, generateMealPlan, generateExercises } from '@/lib/nutrition';
import { Download, Share2, RefreshCw, CheckCircle2, Flame, Utensils, Coffee, Pizza, Croissant, Dumbbell, Clock, Calendar } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function ResultPage() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const pdfRoot = useRef(null);

  useEffect(() => {
    const data = localStorage.getItem('dietFormData');
    if (data) {
      const { weight, height, age, gender, activityLevel, goal } = JSON.parse(data);
      const bmr = calculateBMR(Number(weight), Number(height), Number(age), gender);
      const tdee = calculateTDEE(bmr, activityLevel);
      const targetCalories = calculateTargetCalories(tdee, goal);
      const meals = generateMealPlan(targetCalories);
      const exercises = generateExercises(goal);

      setPlan({
        calories: Math.round(targetCalories),
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        meals,
        exercises,
        goal,
      });
    }
    setLoading(false);
  }, []);

  const handleSave = async () => {
    const data = localStorage.getItem('dietFormData');
    if (!data || !plan) return;
    
    const formData = JSON.parse(data);
    const planToSave = {
      ...formData,
      calories: plan.calories,
      meals: plan.meals,
    };

    try {
      const res = await fetch('/api/plans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(planToSave),
      });
      const result = await res.json();
      if (result.success) {
        alert('Plan saved successfully!');
      }
    } catch (err) {
      alert('Failed to save plan.');
    }
  };

  const downloadPDF = async () => {
    const element = pdfRoot.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('my-diet-plan.pdf');
  };

  if (loading) return <div className="text-center py-20 text-gray-500">Loading your perfect plan...</div>;
  if (!plan) return <div className="text-center py-20 text-red-500">No data found. Please go back and fill the form.</div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 font-outfit">Your Personalized Plan</h1>
          <p className="text-gray-500 mt-2">Based on your metrics to help you <span className="text-green-600 font-bold capitalize">{plan.goal}</span> weight.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={downloadPDF}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-all font-semibold"
          >
            <Download size={18} /> Download PDF
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all font-semibold shadow-lg shadow-green-100"
          >
            <Share2 size={18} /> Save Plan
          </button>
        </div>
      </div>

      <div ref={pdfRoot} className="space-y-8">
        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-500 font-medium">Daily Target</span>
              <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500">
                <Flame size={20} />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-4xl font-bold text-gray-900">{plan.calories}</h2>
              <span className="text-gray-500 font-medium">kcal/day</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-500 font-medium">Basal Metabolic Rate</span>
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500">
                <RefreshCw size={20} />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-4xl font-bold text-gray-900">{plan.bmr}</h2>
              <span className="text-gray-500 font-medium">kcal (BMR)</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-500 font-medium">Maintenance (TDEE)</span>
              <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-500">
                <CheckCircle2 size={20} />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-4xl font-bold text-gray-900">{plan.tdee}</h2>
              <span className="text-gray-500 font-medium">kcal (Maintenance)</span>
            </div>
          </div>
        </div>

        {/* Meal Plan Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <MealCard 
            title="Breakfast" 
            items={plan.meals.breakfast} 
            icon={<Coffee />} 
            color="bg-yellow-500" 
            image="https://images.unsplash.com/photo-1494390248081-4e521a5940db?auto=format&fit=crop&q=80&w=800"
          />
          <MealCard 
            title="Lunch" 
            items={plan.meals.lunch} 
            icon={<Utensils />} 
            color="bg-green-500" 
            image="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800"
          />
          <MealCard 
            title="Dinner" 
            items={plan.meals.dinner} 
            icon={<Pizza />} 
            color="bg-blue-500" 
            image="https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800"
          />
          <MealCard 
            title="Snacks" 
            items={plan.meals.snacks} 
            icon={<Croissant />} 
            color="bg-orange-500" 
            image="https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=800"
          />
        </div>

        {/* Exercise Plan Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-white">
              <Dumbbell size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 font-outfit">Recommended Exercise Routine</h2>
              <p className="text-gray-500">Optimized to complement your {plan.goal} goal.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plan.exercises.map((ex, i) => (
              <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-all space-y-4">
                <div className="flex justify-between items-start">
                  <span className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-xs font-black uppercase tracking-wider">{ex.type}</span>
                </div>
                <h4 className="text-lg font-bold text-gray-900 leading-tight">{ex.title}</h4>
                <div className="space-y-2 pt-2">
                  <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                    <Clock size={14} className="text-green-500" /> {ex.duration}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                    <Calendar size={14} className="text-blue-500" /> {ex.freq}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MealCard({ title, items, icon, color, image }) {
  return (
    <div className="bg-white overflow-hidden rounded-[2.5rem] border border-gray-100 shadow-sm transition-all hover:shadow-xl hover:shadow-green-50/50 group">
      <div className="h-48 overflow-hidden relative">
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-6 left-6 flex items-center gap-3">
          <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center text-white shadow-lg`}>
            {icon}
          </div>
          <h3 className="text-2xl font-bold text-white font-outfit">{title}</h3>
        </div>
      </div>
      <div className="p-8 space-y-4">
        <ul className="space-y-3">
          {items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-600 bg-gray-50/50 p-4 rounded-2xl border border-gray-100/50 transition-colors hover:bg-white hover:border-green-100">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
              <span className="font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
