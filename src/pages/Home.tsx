import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Stethoscope, Baby, Heart, Activity } from 'lucide-react';

export default function Home() {
  return (
    <div className="max-w-md mx-auto space-y-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalClinic",
        "name": "مستوصف منظمة أوسوم",
        "description": "مستوصف طبي مجاني تابع لمنظمة أوسوم في مدينة منبج ريف حلب سوريا",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "منبج",
          "addressRegion": "ريف حلب",
          "addressCountry": "SY"
        },
        "telephone": "",
        "url": "https://uossm-manbij.netlify.app",
        "medicalSpecialty": ["طب عام", "طب أطفال", "نسائية وتوليد", "طب أسنان"]
      }) }} />
      
      {/* Hero Section */}
      <section className="bg-[#fff5f2] rounded-[24px] p-8 text-right shadow-[0_2px_8px_rgba(0,0,0,0.04)] relative overflow-hidden">
        <h1 className="text-3xl font-bold text-gray-800 mb-3 leading-tight">
          رعاية طبية تثق بها
        </h1>
        <p className="text-base text-gray-600 leading-relaxed mb-8">
          نقدم لكم رعاية طبية متميزة في مدينة منبج. احجز موعدك الآن بكل سهولة.
        </p>
        <Link to="/booking" className="bg-primary text-white w-full py-4 rounded-[20px] text-lg font-bold flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(232,114,74,0.3)] hover:opacity-90 transition-opacity">
          <Calendar size={24} />
          احجز موعدك
        </Link>
      </section>

      {/* Info Section */}
      <section className="flex gap-4">
        <div className="flex-1 bg-white rounded-[24px] p-4 flex flex-col items-center text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <div className="w-12 h-12 bg-[#fff5f2] rounded-full text-primary flex items-center justify-center mb-3">
            <Clock size={24} />
          </div>
          <h2 className="text-sm font-bold text-gray-800">ساعات العمل</h2>
          <p className="text-xs text-gray-500 mt-1">الأحد - الخميس<br/>09:00 ص - 02:00 م</p>
        </div>

        <div className="flex-1 bg-white rounded-[24px] p-4 flex flex-col items-center text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          <div className="w-12 h-12 bg-[#fff5f2] rounded-full text-primary flex items-center justify-center mb-3">
            <MapPin size={24} />
          </div>
          <h2 className="text-sm font-bold text-gray-800">موقعنا</h2>
          <p className="text-xs text-gray-500 mt-1">منبج، الشارع الرئيسي<br/>مقابل البلدية</p>
        </div>
      </section>

      {/* Quick Services */}
      <section className="bg-transparent">
        <div className="flex justify-between items-center mb-4 px-2">
          <h2 className="text-lg font-bold text-gray-800">التخصصات</h2>
          <Link to="/services" className="text-primary text-sm font-bold">عرض الكل</Link>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {/* General Medicine - Larger Card */}
          <div className="col-span-2 bg-white rounded-[24px] p-6 flex items-center gap-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <div className="w-16 h-16 bg-[#fff5f2] rounded-full text-primary flex items-center justify-center flex-shrink-0">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/>
                <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/>
                <circle cx="20" cy="10" r="2"/>
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">الطب العام</h3>
              <p className="text-xs text-gray-500 leading-relaxed">رعاية صحية شاملة ومتابعة دورية لجميع أفراد الأسرة.</p>
            </div>
          </div>

          {/* Pediatrics */}
          <div className="bg-white rounded-[24px] p-5 flex flex-col items-center text-center gap-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <div className="w-14 h-14 bg-[#fff5f2] rounded-full text-primary flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12h.01"/>
                <path d="M15 12h.01"/>
                <path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/>
                <path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>
              </svg>
            </div>
            <h3 className="text-sm font-bold text-gray-800">طب الأطفال</h3>
          </div>

          {/* Women's Health */}
          <div className="bg-white rounded-[24px] p-5 flex flex-col items-center text-center gap-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <div className="w-14 h-14 bg-[#fff5f2] rounded-full text-primary flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                <path d="M12 5 9.04 9.2a2 2 0 0 0-.28 1.2c.09.7.62 1.3 1.3 1.4L12 12l1.94-.2a1.8 1.8 0 0 0 1.3-1.4 2 2 0 0 0-.28-1.2L12 5Z"/>
              </svg>
            </div>
            <h3 className="text-sm font-bold text-gray-800">النسائية</h3>
          </div>
          
          {/* Internal Medicine */}
          <div className="bg-white rounded-[24px] p-5 flex flex-col items-center text-center gap-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <div className="w-14 h-14 bg-[#fff5f2] rounded-full text-primary flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z"/>
              </svg>
            </div>
            <h3 className="text-sm font-bold text-gray-800">الداخلية</h3>
          </div>

          {/* Dental */}
          <div className="bg-white rounded-[24px] p-5 flex flex-col items-center text-center gap-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <div className="w-14 h-14 bg-[#fff5f2] rounded-full text-primary flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22a9.97 9.97 0 0 0 7.07-2.93A9.97 9.97 0 0 0 22 12c0-5.52-4.48-10-10-10S2 6.48 2 12a9.97 9.97 0 0 0 2.93 7.07A9.97 9.97 0 0 0 12 22z"/>
                <path d="M12 2v20"/>
                <path d="M2 12h20"/>
                <path d="M12 12c-2 0-4-1-4-3s2-3 4-3 4 1 4 3-2 3-4 3z"/>
                <path d="M12 12c-2 0-4 1-4 3s2 3 4 3 4-1 4-3-2-3-4-3z"/>
              </svg>
            </div>
            <h3 className="text-sm font-bold text-gray-800">طب الأسنان</h3>
          </div>

        </div>
      </section>
    </div>
  );
}
