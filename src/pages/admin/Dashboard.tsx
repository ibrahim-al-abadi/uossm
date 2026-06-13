import { useState, useEffect } from 'react';
import { mockDb } from '../../mockDb';
import { Users, CalendarCheck, Clock, Activity } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    today: 0,
    pending: 0,
    noShowToday: 0,
    total: 0
  });
  const [todayBookings, setTodayBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const todayStr = new Date().toISOString().split('T')[0];
        
        const data = await mockDb.bookings.getAll();
        
        let todayCount = 0;
        let pendingCount = 0;
        let noShowTodayCount = 0;
        let totalCount = data.length;
        const todayList: any[] = [];

        data.forEach(doc => {
          if (doc.date === todayStr) {
            todayCount++;
            todayList.push(doc);
            if (doc.status === 'لم يحضر') noShowTodayCount++;
          }
          if (doc.status === 'جديد') pendingCount++;
        });

        todayList.sort((a, b) => a.time.localeCompare(b.time));

        setTodayBookings(todayList);
        setStats({
          today: todayCount,
          pending: pendingCount,
          noShowToday: noShowTodayCount,
          total: totalCount
        });
      } catch (err) {
        console.error("Error fetching stats:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="text-2xl font-bold">جاري التحميل...</div>;
  }

  const statCards = [
    { title: 'حجوزات اليوم', value: stats.today, icon: CalendarCheck, color: 'bg-blue-500' },
    { title: 'إجمالي الحجوزات', value: stats.total, icon: Users, color: 'bg-green-500' },
    { title: 'قيد الانتظار', value: stats.pending, icon: Clock, color: 'bg-yellow-500' },
    { title: 'لم يحضر اليوم', value: stats.noShowToday, icon: Activity, color: 'bg-red-500' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-8 px-2">نظرة عامة</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white rounded-[24px] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex items-center gap-4">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center ${stat.color.replace('bg-', 'bg-opacity-10 text-').replace('500', '600')} bg-${stat.color.replace('bg-', '').replace('500', '50')}`}>
                <Icon size={28} className={stat.color.replace('bg-', 'text-')} />
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-1">{stat.title}</p>
                <p className="text-2xl font-black text-gray-800">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        <h2 className="text-xl font-bold text-gray-800 mb-6">حجوزات اليوم</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="pb-4 font-bold text-gray-400 text-sm">المريض</th>
                <th className="pb-4 font-bold text-gray-400 text-sm">التخصص</th>
                <th className="pb-4 font-bold text-gray-400 text-sm">الوقت</th>
                <th className="pb-4 font-bold text-gray-400 text-sm">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {todayBookings.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-gray-400 text-sm">لا توجد حجوزات لليوم</td>
                </tr>
              ) : (
                todayBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 font-bold text-gray-800">{booking.fullName}</td>
                    <td className="py-4 text-gray-600 text-sm">{booking.specialty}</td>
                    <td className="py-4 text-gray-600 font-medium" dir="ltr">{booking.time}</td>
                    <td className="py-4">
                      <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                        booking.status === 'جديد' ? 'bg-blue-50 text-blue-600' :
                        booking.status === 'حضر' ? 'bg-green-50 text-green-600' :
                        booking.status === 'لم يحضر' ? 'bg-red-50 text-red-600' :
                        'bg-gray-50 text-gray-600'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
