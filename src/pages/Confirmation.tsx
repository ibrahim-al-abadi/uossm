import { useLocation, Navigate, Link } from 'react-router-dom';
import { Home, Stethoscope } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ar } from 'date-fns/locale';

export default function Confirmation() {
  const location = useLocation();
  const booking = location.state?.booking;

  if (!booking) {
    return <Navigate to="/booking" replace />;
  }

  const handleShare = () => {
    const text = `مرحباً، هذا تأكيد حجز موعدي في مستوصف أوسوم - منبج.\nرقم الحجز: ${booking.bookingNumber}\nالاسم: ${booking.fullName}\nالتخصص: ${booking.specialty}\nالتاريخ: ${format(parseISO(booking.date), 'EEEE d MMMM yyyy', { locale: ar })}\nالوقت: ${booking.time}\n\nيرجى الحضور قبل الموعد بـ 15 دقيقة.`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="max-w-md mx-auto pb-8">
      <div className="bg-[#fff5f2] rounded-[32px] shadow-[0_4px_20px_rgba(0,0,0,0.04)] overflow-hidden mb-6 relative">
        <div className="p-8 text-center border-b border-primary/10">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-primary">
            <Stethoscope size={32} />
          </div>
          <h1 className="text-xl font-bold text-gray-800">مستوصف أوسوم</h1>
          <p className="text-sm text-gray-500 mt-1">منبج - ريف حلب</p>
        </div>

        <div className="p-8 text-center">
          <p className="text-sm text-gray-500 mb-1 font-bold">رقم الحجز</p>
          <p className="text-4xl font-black text-primary tracking-wider" dir="ltr">
            {booking.bookingNumber}
          </p>
        </div>

        <div className="px-6 py-2">
          <div className="bg-white rounded-[24px] p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">الاسم</span>
              <span className="text-base font-bold text-gray-800">{booking.fullName}</span>
            </div>
            <div className="h-px w-full bg-gray-50"></div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">التخصص</span>
              <span className="text-base font-bold text-gray-800">{booking.specialty}</span>
            </div>
            <div className="h-px w-full bg-gray-50"></div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">التاريخ</span>
              <span className="text-base font-bold text-gray-800">
                {format(parseISO(booking.date), 'd MMMM yyyy', { locale: ar })}
              </span>
            </div>
            <div className="h-px w-full bg-gray-50"></div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">الوقت</span>
              <span className="text-base font-bold text-gray-800" dir="ltr">{booking.time}</span>
            </div>
          </div>
        </div>

        <div className="p-6 mt-4 text-center">
          <p className="text-sm font-bold text-primary bg-white/50 py-3 px-4 rounded-[16px] inline-block">
            احتفظ بهذه القسيمة وأبرزها عند الوصول
          </p>
        </div>
      </div>

      <div className="px-2 space-y-4">
        <button 
          onClick={handleShare}
          className="w-full flex items-center justify-center gap-3 py-4 rounded-[20px] text-white font-bold text-lg transition-colors shadow-[0_4px_12px_rgba(37,211,102,0.3)]"
          style={{ backgroundColor: '#25D366' }}
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
          </svg>
          مشاركة عبر واتساب
        </button>
      </div>
    </div>
  );
}
