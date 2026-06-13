import { useEffect, useState } from 'react';
import { mockDb } from '../mockDb';
import { Clock, CalendarDays } from 'lucide-react';
import SpecialtyIcon from '../components/SpecialtyIcon';

interface Specialty {
  id: string;
  name: string;
  description: string;
  availableDays: number[];
  availableTimes: string[];
}

const DAYS_MAP = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

export default function Services() {
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSpecialties = async () => {
      try {
        const data = await mockDb.specialties.getAll();
        setSpecialties(data as Specialty[]);
      } catch (err) {
        console.error("Error fetching specialties:", err);
        setError('حدث خطأ أثناء جلب الخدمات. يرجى المحاولة لاحقاً.');
      } finally {
        setLoading(false);
      }
    };

    fetchSpecialties();
  }, []);

  if (loading) {
    return <div className="text-center text-2xl font-bold py-12">جاري تحميل الخدمات...</div>;
  }

  if (error) {
    return <div className="text-center text-2xl font-bold text-danger py-12">{error}</div>;
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 px-2">الخدمات الطبية</h1>
      
      {specialties.length === 0 ? (
        <div className="text-center text-gray-500 bg-[#f8f8f8] p-8 rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
          لا توجد خدمات مضافة حالياً.
        </div>
      ) : (
        <div className="grid gap-4">
          {specialties.map((spec) => {
            const isGeneral = spec.name.includes('الطب العام');
            return (
              <div 
                key={spec.id} 
                className={`bg-[#f8f8f8] rounded-[24px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] ${
                  isGeneral ? 'p-8' : 'p-6'
                }`}
              >
                <div className={`flex items-center gap-4 mb-4 ${isGeneral ? 'mb-6' : ''}`}>
                  <div className={`${isGeneral ? 'w-16 h-16' : 'w-12 h-12'} bg-[#fff5f2] rounded-full text-primary flex items-center justify-center flex-shrink-0`}>
                    <SpecialtyIcon name={spec.name} className={isGeneral ? 'w-8 h-8' : 'w-6 h-6'} />
                  </div>
                  <h2 className={`${isGeneral ? 'text-2xl' : 'text-xl'} font-bold text-gray-800`}>{spec.name}</h2>
                </div>
                
                <p className={`text-gray-600 mb-6 leading-relaxed ${isGeneral ? 'text-base' : 'text-sm'}`}>
                  {spec.description}
                </p>
                
                <div className="space-y-3 bg-white p-4 rounded-[20px] shadow-sm">
                  <div className="flex items-center gap-3">
                    <CalendarDays className="text-primary" size={20} />
                    <span className="text-sm text-gray-600">
                      {spec.availableDays.map(d => DAYS_MAP[d]).join('، ')}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Clock className="text-primary" size={20} />
                    <span className="text-sm text-gray-600" dir="ltr">
                      {spec.availableTimes[0]} - {spec.availableTimes[spec.availableTimes.length - 1]}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
