import { useState, useEffect } from 'react';
import { mockDb, subscribeToRealtime } from '../../mockDb';
import { Search, Edit, Trash2, Check, X, AlertTriangle, MessageSquare } from 'lucide-react';
import { format, parseISO, isToday, isTomorrow, isThisWeek } from 'date-fns';
import { ar } from 'date-fns/locale';

interface Booking {
  id: string;
  bookingNumber: string;
  fullName: string;
  phone: string;
  specialty: string;
  date: string;
  time: string;
  status: string;
  notes?: string;
}

export default function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [bookingToDelete, setBookingToDelete] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');
  const [noteModal, setNoteModal] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchBookings = async () => {
    try {
      const data = await mockDb.bookings.getAll();
      // Sort desc by id or mock simulation date
      const sorted = data.sort((a, b) => b.id.localeCompare(a.id));
      setBookings(sorted as Booking[]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();

    const unsubscribe = subscribeToRealtime(() => {
      fetchBookings();
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await mockDb.bookings.update(id, { status: newStatus });
      setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
      showToast('تم تحديث الحالة بنجاح', 'success');
    } catch (err) {
      console.error("Error updating status:", err);
      showToast('حدث خطأ أثناء تحديث الحالة.', 'error');
    }
  };

  const confirmDelete = async () => {
    if (!bookingToDelete) return;
    
    try {
      await mockDb.bookings.delete(bookingToDelete);
      setBookings(bookings.filter(b => b.id !== bookingToDelete));
      showToast('تم حذف الحجر بنجاح', 'success');
    } catch (err) {
      console.error("Error deleting booking:", err);
    } finally {
      setBookingToDelete(null);
    }
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.fullName.includes(searchTerm) || b.phone.includes(searchTerm) || b.bookingNumber.includes(searchTerm);
    if (!matchesSearch) return false;
    
    if (filter === 'all') return true;
    const d = parseISO(b.date);
    if (filter === 'today') return isToday(d);
    if (filter === 'tomorrow') return isTomorrow(d);
    if (filter === 'week') return isThisWeek(d, { weekStartsOn: 0 });
    return true;
  });

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'جديد': return <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">جديد</span>;
      case 'حضر': return <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold">حضر</span>;
      case 'لم يحضر': return <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-bold">لم يحضر</span>;
      default: return <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-bold">{status}</span>;
    }
  };

  if (loading) {
    return <div className="text-2xl font-bold">جاري التحميل...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 px-2">
        <h1 className="text-2xl font-bold text-gray-800">إدارة الحجوزات</h1>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="flex bg-white rounded-[20px] shadow-sm p-1">
            <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-[16px] font-bold text-sm transition-all ${filter === 'all' ? 'bg-[#fff5f2] text-primary' : 'text-gray-500 hover:bg-gray-50'}`}>الكل</button>
            <button onClick={() => setFilter('today')} className={`px-4 py-2 rounded-[16px] font-bold text-sm transition-all ${filter === 'today' ? 'bg-[#fff5f2] text-primary' : 'text-gray-500 hover:bg-gray-50'}`}>اليوم</button>
            <button onClick={() => setFilter('tomorrow')} className={`px-4 py-2 rounded-[16px] font-bold text-sm transition-all ${filter === 'tomorrow' ? 'bg-[#fff5f2] text-primary' : 'text-gray-500 hover:bg-gray-50'}`}>غداً</button>
            <button onClick={() => setFilter('week')} className={`px-4 py-2 rounded-[16px] font-bold text-sm transition-all ${filter === 'week' ? 'bg-[#fff5f2] text-primary' : 'text-gray-500 hover:bg-gray-50'}`}>هذا الأسبوع</button>
          </div>
          <div className="relative w-full sm:w-64">
            <input
            type="text"
            placeholder="بحث..."
            className="w-full bg-white rounded-[20px] pl-12 pr-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[32px] shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden p-6 md:p-8">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="pb-4 font-bold text-gray-400 text-sm">رقم الحجز</th>
                <th className="pb-4 font-bold text-gray-400 text-sm">المريض</th>
                <th className="pb-4 font-bold text-gray-400 text-sm">التخصص</th>
                <th className="pb-4 font-bold text-gray-400 text-sm">الموعد</th>
                <th className="pb-4 font-bold text-gray-400 text-sm">الحالة</th>
                <th className="pb-4 font-bold text-gray-400 text-sm text-center">ملاحظات</th>
                <th className="pb-4 font-bold text-gray-400 text-sm text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-400 text-sm">لا توجد حجوزات مطابقة</td>
                </tr>
              ) : (
                filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 font-mono text-xs text-gray-500" dir="ltr">{booking.bookingNumber}</td>
                    <td className="py-4">
                      <div className="font-bold text-gray-800 text-sm">{booking.fullName}</div>
                      <div className="text-xs text-gray-400 mt-1" dir="ltr">{booking.phone}</div>
                    </td>
                    <td className="py-4 text-gray-600 text-sm">{booking.specialty}</td>
                    <td className="py-4">
                      <div className="text-gray-800 text-sm">{booking.date}</div>
                      <div className="text-xs text-gray-500 font-medium mt-1" dir="ltr">{booking.time}</div>
                    </td>
                    <td className="py-4">{getStatusBadge(booking.status)}</td>
                    <td className="py-4 text-center">
                      {booking.notes ? (
                        <button onClick={() => setNoteModal(booking.notes || '')} className="text-primary bg-primary/5 hover:bg-primary/10 p-2 rounded-full transition-colors">
                          <MessageSquare size={18} />
                        </button>
                      ) : (
                        <span className="text-gray-300">-</span>
                      )}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center justify-center gap-2">
                        <select
                          className="bg-gray-50 border-none rounded-[12px] px-3 py-1.5 text-xs font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                          value={booking.status}
                          onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                        >
                          <option value="جديد">جديد</option>
                          <option value="حضر">حضر</option>
                          <option value="لم يحضر">لم يحضر</option>
                        </select>
                        <button
                          onClick={() => setBookingToDelete(booking.id)}
                          className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                          title="حذف الحجز"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {bookingToDelete && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-[32px] max-w-sm w-full shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center text-red-500 mb-4">
                <AlertTriangle size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">تأكيد الحذف</h3>
              <p className="text-gray-500 text-sm">
                هل أنت متأكد من حذف هذا الحجز نهائياً؟
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={confirmDelete}
                className="flex-1 bg-red-500 text-white py-3 rounded-[20px] font-bold text-sm hover:bg-red-600 transition-colors shadow-[0_4px_12px_rgba(239,68,68,0.3)]"
              >
                حذف
              </button>
              <button
                onClick={() => setBookingToDelete(null)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-[20px] font-bold text-sm hover:bg-gray-200 transition-colors"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Note Modal */}
      {noteModal && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-[32px] max-w-sm w-full shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-800">ملاحظات المريض</h3>
              <button onClick={() => setNoteModal(null)} className="text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-2 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap bg-[#f8f8f8] p-5 rounded-[24px]">
              {noteModal}
            </p>
            <button onClick={() => setNoteModal(null)} className="w-full bg-primary text-white py-3 mt-6 rounded-[20px] font-bold text-sm shadow-[0_4px_12px_rgba(232,114,74,0.3)]">
              إغلاق
            </button>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-4">
          <div className={`px-6 py-3 rounded-[20px] shadow-lg font-bold text-sm flex items-center gap-2 ${
            toast.type === 'success' ? 'bg-green-500 text-white shadow-[0_4px_12px_rgba(34,197,94,0.3)]' : 'bg-red-500 text-white shadow-[0_4px_12px_rgba(239,68,68,0.3)]'
          }`}>
            {toast.type === 'success' ? <Check size={18} /> : <AlertTriangle size={18} />}
            {toast.message}
          </div>
        </div>
      )}
    </div>
  );
}
