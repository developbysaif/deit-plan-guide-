import Link from 'next/link';
import { Home, Calculator, LayoutDashboard, History, Settings, Apple } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Generate Plan', href: '/generate', icon: Calculator },
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'History', href: '/history', icon: History },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-100 flex flex-col z-50">
      <div className="p-6 flex items-center gap-2">
        <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-green-200">
          <Apple size={24} />
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">
          VitalScale
        </span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all duration-200 group"
          >
            <item.icon size={20} className="group-hover:scale-110 transition-transform" />
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4">
        <div className="bg-gradient-to-br from-green-500 to-blue-600 rounded-2xl p-4 text-white">
          <p className="text-sm font-medium opacity-90">Go Premium</p>
          <p className="text-xs mt-1 opacity-75">Unlock personalized AI meal plans and tracking.</p>
          <button className="mt-4 w-full bg-white text-green-600 py-2 rounded-lg text-sm font-bold hover:bg-opacity-90 transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
