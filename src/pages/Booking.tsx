import { useState, useEffect, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockDb } from '../mockDb';
import { format, addDays } from 'date-fns';
import { ar } from 'date-fns/locale';

interface Specialty {
  id: string;
  name: string;
  availableDays: number[];
  availableTimes: string[];
  maxPerSlot: number;
}

export default function Booking() {
  const navigate = useNavigate();
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [specialtyId, setSpecialtyId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  // Derived State
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);
  const selectedSpecialty = specialties.find(s => s.id === specialtyId);

  useEffect(() => {
    const fetchSpecialties = async () => {
      try {
        const data = await mockDb.specialties.getAll();
        setSpecialties(data as Specialty[]);
      } catch (err) {
        console.error("Error fetching specialties:", err);
        setError('تعذر تحميل التخصصات. يرجى المحاولة لاحقاً.');
      } finally {
        setLoading(false);
      }
    };
    fetchSpecialties();
  }, []);

  // Update available times when date or specialty changes
  useEffect(() => {
    if (!selectedSpecialty || !date) {
      setAvailableTimes([]);
      setTime('');
      return;
    }

    const checkAvailability = async () => {
      try {
        const bookings = await mockDb.bookings.getAll();
        const data = bookings.filter(b => 
          b.specialty === selectedSpecialty.name && 
          b.date === date && 
          ['جديد', 'حضر'].includes(b.status)
        );
        
        const bookingsCountByTime: Record<string, number> = {};
        data.forEach(doc => {
          const t = doc.time;
          bookingsCountByTime[t] = (bookingsCountByTime[t] || 0) + 1;
        });

        // Filter times that haven't reached max capacity
        const available = selectedSpecialty.availableTimes.filter(t => {
          const count = bookingsCountByTime[t] || 0;
          return count < selectedSpecialty.maxPerSlot;
        });

        setAvailableTimes(available);
      } catch (err) {
        console.error("Error checking availability:", err);
      }
    };

    checkAvailability();
  }, [selectedSpecialty, date]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName || !phone || !age || !gender || !specialtyId || !date || !time) {
      setError('يرجى تعبئة جميع الحقول المطلوبة.');
      return;
    }

    if (!selectedSpecialty) return;

    setSubmitting(true);
    try {
      // Generate booking number
      const year = new Date().getFullYear();
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const bookingNumber = `MB-${year}-${randomNum}`;

      const bookingData = {
        bookingNumber,
        fullName,
        phone,
        age: parseInt(age, 10),
        gender,
        specialty: selectedSpecialty.name,
        date,
        time,
        notes,
        status: 'جديد'
      };

      const data = await mockDb.bookings.insert(bookingData);
      
      // Navigate to confirmation page
      navigate('/confirmation', { state: { booking: data } });
    } catch (err) {
      console.error("Error submitting booking:", err);
      setError('حدث خطأ أثناء الحجز. يرجى المحاولة مرة أخرى.');
      setSubmitting(false);
    }
  };

  const generateAvailableDays = (specialty: Specialty) => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = addDays(today, i);
      if (specialty.availableDays.includes(d.getDay())) {
        days.push(d);
      }
    }
    return days;
  };

  const availableDaysList = selectedSpecialty ? generateAvailableDays(selectedSpecialty) : [];

  if (loading) {
    return <div className="text-center text-2xl font-bold py-12">جاري التحميل...</div>;
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 px-2">حجز موعد جديد</h1>
      
      {error && (
        <div className="bg-red-50 text-danger p-4 rounded-[20px] text-sm font-bold mb-6 text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-[#f8f8f8] rounded-[24px] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">الاسم الكامل</label>
            <input
              type="text"
              className="w-full bg-white rounded-[20px] px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              placeholder="الاسم الثلاثي"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">رقم الهاتف</label>
            <input
              type="tel"
              className="w-full bg-white rounded-[20px] px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              placeholder="09XXXXXXXX"
              dir="ltr"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">العمر</label>
              <input
                type="number"
                className="w-full bg-white rounded-[20px] px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
                min="0"
                max="120"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">الجنس</label>
              <select
                className="w-full bg-white rounded-[20px] px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                required
              >
                <option value="male">ذكر</option>
                <option value="female">أنثى</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">التخصص المطلوب</label>
            <select
              className="w-full bg-white rounded-[20px] px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
              value={specialtyId}
              onChange={(e) => {
                setSpecialtyId(e.target.value);
                setDate('');
                setTime('');
              }}
              required
            >
              <option value="">-- اختر التخصص --</option>
              {specialties.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
        </div>

        {selectedSpecialty && (
          <div className="bg-[#fff5f2] rounded-[24px] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-4 text-center">اختر يوم الموعد</label>
              <div className="flex overflow-x-auto gap-3 pb-2 snap-x hide-scrollbar">
                {availableDaysList.map(d => {
                  const dateStr = format(d, 'yyyy-MM-dd');
                  const isSelected = date === dateStr;
                  return (
                    <button
                      key={dateStr}
                      type="button"
                      onClick={() => {
                        setDate(dateStr);
                        setError('');
                      }}
                      className={`flex-shrink-0 w-20 h-24 rounded-[20px] flex flex-col items-center justify-center transition-all snap-center ${
                        isSelected 
                          ? 'bg-primary text-white shadow-md scale-105' 
                          : 'bg-white text-gray-600 shadow-sm hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-sm font-bold mb-1">{format(d, 'EEE', { locale: ar })}</span>
                      <span className="text-xl font-bold">{format(d, 'd')}</span>
                    </button>
                  );
                })}
              </div>
              {availableDaysList.length === 0 && (
                <p className="text-danger text-sm mt-4 text-center">لا توجد أيام متاحة.</p>
              )}
            </div>

            {date && (
              <div className="pt-6 border-t border-primary/10">
                <label className="block text-sm font-bold text-gray-800 mb-4 text-center">اختر الوقت</label>
                {availableTimes.length > 0 ? (
                  <div className="grid grid-cols-3 gap-3">
                    {availableTimes.map(t => {
                      const isSelected = time === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTime(t)}
                          className={`py-3 rounded-[16px] text-sm font-bold transition-all ${
                            isSelected
                              ? 'bg-primary text-white shadow-md scale-105'
                              : 'bg-white text-gray-600 shadow-sm hover:bg-gray-50'
                          }`}
                          dir="ltr"
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white text-danger p-3 rounded-[16px] text-center text-sm shadow-sm">
                    جميع المواعيد محجوزة.
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div className="bg-[#f8f8f8] rounded-[24px] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <label className="block text-sm font-bold text-gray-700 mb-2">ملاحظات إضافية</label>
          <textarea
            className="w-full bg-white rounded-[20px] px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm min-h-[100px]"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="أي معلومات إضافية..."
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={submitting || !time}
          className="w-full bg-primary text-white py-4 rounded-[20px] text-lg font-bold shadow-[0_4px_12px_rgba(232,114,74,0.3)] disabled:opacity-50 disabled:shadow-none transition-all"
        >
          {submitting ? 'جاري التأكيد...' : 'تأكيد الحجز'}
        </button>
      </form>
    </div>
  );
}
