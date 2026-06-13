import { Outlet, Link, useLocation } from 'react-router-dom';
import { Calendar, Stethoscope, Info, Home } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Layout() {
  const location = useLocation();

  const navItems = [
    { name: 'الرئيسية', path: '/', icon: Home },
    { name: 'الخدمات', path: '/services', icon: Stethoscope },
    { name: 'حجز موعد', path: '/booking', icon: Calendar },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa]">
      {/* Top Navigation Bar */}
      <header className="bg-white shadow-[0_2px_20px_rgba(0,0,0,0.04)] px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 sticky top-0 z-50">
        <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
          <div className="w-10 h-10 bg-[#fff5f2] text-primary rounded-full flex items-center justify-center">
            <Stethoscope size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-800">أوسوم</h1>
            <p className="text-[10px] text-gray-500">مستوصف منبج</p>
          </div>
        </div>

        <nav className="flex items-center justify-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-[16px] transition-all duration-300 whitespace-nowrap",
                  isActive ? "bg-[#fff5f2] text-primary" : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                )}
              >
                <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                <span className={cn("text-xs sm:text-sm font-bold block", isActive ? "text-primary" : "text-gray-600")}>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="flex-grow px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
