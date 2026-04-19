import Link from 'next/link';
import { ArrowRight, CheckCircle, Zap, Shield, Star } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-20 py-10">
      {/* Hero Section */}
      <section className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
        <div className="space-y-8 text-left animate-in slide-in-from-left duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-bold tracking-wide uppercase border border-green-100">
            <Zap size={16} /> Precision Nutrition
          </div>
          <h1 className="text-6xl xl:text-7xl font-extrabold tracking-tight text-gray-900 font-outfit leading-[1.1]">
            Get Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 underline decoration-green-200 underline-offset-8">Perfect Diet</span> <br />
            In 30 Seconds.
          </h1>
          <p className="text-xl text-gray-500 max-w-xl leading-relaxed">
            VitalScale calculates your exact caloric needs and generates a full weekly meal plan. No guesswork, just results.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/generate"
              className="bg-green-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-green-700 transition-all flex items-center gap-3 shadow-2xl shadow-green-200 hover:-translate-y-1"
            >
              Start My Plan <ArrowRight size={20} />
            </Link>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-400 font-medium">
             <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                  </div>
                ))}
             </div>
             <span>Joined by 5,000+ health enthusiasts</span>
          </div>
        </div>

        {/* Impactful Preview Section */}
        <div className="relative animate-in slide-in-from-right duration-1000">
          <div className="absolute -inset-4 bg-gradient-to-tr from-green-400 to-blue-500 rounded-[3rem] blur-3xl opacity-20 animate-pulse"></div>
          
          {/* Floating Diet Card Preview */}
          <div className="relative bg-white/80 backdrop-blur-xl border border-white p-8 rounded-[3rem] shadow-2xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">Today's Protocol</h3>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-xs font-black uppercase">2,450 kcal</span>
            </div>
            
            <div className="space-y-4">
               <PreviewItem label="Breakfast" meal="Greek Yogurt & Nuts" time="08:00 AM" color="bg-yellow-400" />
               <PreviewItem label="Lunch" meal="Grilled Chicken Salad" time="01:30 PM" color="bg-green-500" />
               <PreviewItem label="Dinner" meal="Steamed Salmon & Veg" time="07:30 PM" color="bg-blue-500" />
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
               <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-green-500"></span>
                  <span className="font-bold text-gray-700">Protein 40%</span>
               </div>
               <div className="text-gray-400 font-medium tracking-tight">VITALSCALE AI ✓</div>
            </div>
          </div>

          {/* Background Decorative Image */}
          <img 
            src="/hero.png" 
            alt="Healthy fresh food" 
            className="absolute -bottom-12 -right-12 w-48 h-48 rounded-[2rem] border-4 border-white shadow-2xl rotate-6 object-cover hidden xl:block"
          />
        </div>
      </section>

      {/* Stats / Proof */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {[
          { label: 'Calculated Meals', value: '10K+', icon: Zap },
          { label: 'Happy Users', value: '5,000+', icon: Star },
          { label: 'Progress Tracked', value: '50K lbs', icon: Shield },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm glass">
            <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mx-auto mb-4">
              <stat.icon size={24} />
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-gray-500 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Features */}
      <section className="space-y-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 font-outfit">Why choose VitalScale?</h2>
          <p className="text-gray-500 mt-2">Everything you need to reach your target weight.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            'Custom Calorie Calculation',
            'Weekly Progress Visuals',
            'Nutrient-Dense Meal Plans',
            'PDF Export for Printing',
          ].map((feature, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-50 flex items-start gap-3 card-hover shadow-sm">
              <CheckCircle className="text-green-500 mt-1 flex-shrink-0" size={20} />
              <span className="font-semibold text-gray-800">{feature}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function PreviewItem({ label, meal, time, color }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/50 border border-white hover:bg-white transition-all group">
      <div className={`w-10 h-10 ${color} rounded-xl flex-shrink-0 flex items-center justify-center text-white shadow-lg`}>
        <CheckCircle size={18} />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{label}</span>
          <span className="text-[10px] font-bold text-gray-300">{time}</span>
        </div>
        <p className="text-sm font-bold text-gray-800 group-hover:text-green-600 transition-colors uppercase tracking-tight">{meal}</p>
      </div>
    </div>
  );
}
