import { useEffect, useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, Stethoscope, LogOut } from 'lucide-react';
import { cn } from './Layout';

export default function AdminLayout() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('adminAuth') === 'true';
    if (!isAuthenticated) {
      navigate('/admin/login');
    } else {
      setLoading(false);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-2xl font-bold text-primary">جاري التحميل...</div>
      </div>
    );
  }

  const navItems = [
    { name: 'لوحة التحكم', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'إدارة الحجوزات', path: '/admin/bookings', icon: CalendarDays },
    { name: 'إدارة التخصصات', path: '/admin/specialties', icon: Stethoscope },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#fafafa]">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white shadow-[0_2px_20px_rgba(0,0,0,0.04)] flex-shrink-0 z-10">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-primary">لوحة الإدارة</h2>
          <p className="text-xs text-gray-500 mt-1">مستوصف أوسوم</p>
        </div>
        <nav className="p-4 flex flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-[20px] text-sm font-bold transition-all",
                  isActive ? "bg-[#fff5f2] text-primary" : "text-gray-500 hover:bg-gray-50"
                )}
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-[20px] text-sm font-bold transition-colors hover:bg-red-50 text-red-500 mt-auto md:mt-8"
          >
            <LogOut size={20} />
            تسجيل الخروج
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
