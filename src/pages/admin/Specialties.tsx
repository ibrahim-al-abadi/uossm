import { useState, useEffect, FormEvent } from 'react';
import { mockDb, subscribeToRealtime } from '../../mockDb';
import { Plus, Edit, Trash2, X, Save } from 'lucide-react';

interface Specialty {
  id: string;
  name: string;
  description: string;
  availableDays: number[];
  availableTimes: string[];
  maxPerSlot: number;
}

const DAYS_MAP = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

export default function Specialties() {
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [availableDays, setAvailableDays] = useState<number[]>([]);
  const [timesStr, setTimesStr] = useState('');
  const [maxPerSlot, setMaxPerSlot] = useState(1);

  const fetchSpecialties = async () => {
    try {
      const data = await mockDb.specialties.getAll();
      setSpecialties(data as Specialty[]);
    } catch (err) {
      console.error("Error loading mock specialties:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpecialties();

    // Subscribe to simulated realtime changes
    const unsubscribe = subscribeToRealtime(() => {
      fetchSpecialties();
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const resetForm = () => {
    setName('');
    setDescription('');
    setAvailableDays([]);
    setTimesStr('09:00, 09:30, 10:00, 10:30, 11:00, 11:30, 12:00, 12:30, 13:00, 13:30');
    setMaxPerSlot(1);
    setEditingId(null);
  };

  const handleOpenModal = (spec?: Specialty) => {
    if (spec) {
      setName(spec.name);
      setDescription(spec.description);
      setAvailableDays(spec.availableDays);
      setTimesStr(spec.availableTimes.join(', '));
      setMaxPerSlot(spec.maxPerSlot);
      setEditingId(spec.id);
    } else {
      resetForm();
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const toggleDay = (dayIndex: number) => {
    setAvailableDays(prev => 
      prev.includes(dayIndex) 
        ? prev.filter(d => d !== dayIndex)
        : [...prev, dayIndex].sort()
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    const availableTimes = timesStr.split(',').map(t => t.trim()).filter(t => t);
    
    const data = {
      name,
      description,
      availableDays,
      availableTimes,
      maxPerSlot: Number(maxPerSlot)
    };

    try {
      if (editingId) {
        await mockDb.specialties.update(editingId, data);
      } else {
        await mockDb.specialties.insert(data);
      }
      handleCloseModal();
    } catch (err) {
      console.error("Error saving specialty:", err);
      alert("حدث خطأ أثناء الحفظ");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا التخصص؟')) {
      try {
        await mockDb.specialties.delete(id);
      } catch (err) {
        console.error("Error deleting specialty:", err);
        alert("حدث خطأ أثناء الحذف");
      }
    }
  };

  if (loading) return <div className="text-2xl font-bold">جاري التحميل...</div>;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8 px-2">
        <h1 className="text-2xl font-bold text-gray-800">إدارة التخصصات</h1>
        <button onClick={() => handleOpenModal()} className="bg-primary text-white px-6 py-3 rounded-[20px] font-bold text-sm shadow-[0_4px_12px_rgba(232,114,74,0.3)] hover:opacity-90 transition-all flex items-center">
          <Plus className="ml-2" size={20} />
          إضافة تخصص
        </button>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {specialties.map(spec => (
          <div key={spec.id} className="bg-white rounded-[32px] shadow-[0_4px_20px_rgba(0,0,0,0.04)] p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-primary/20"></div>
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-xl font-bold text-gray-800">{spec.name}</h2>
              <div className="flex gap-2">
                <button onClick={() => handleOpenModal(spec)} className="w-10 h-10 flex items-center justify-center text-blue-500 bg-blue-50 hover:bg-blue-100 rounded-full transition-colors">
                  <Edit size={18} />
                </button>
                <button onClick={() => handleDelete(spec.id)} className="w-10 h-10 flex items-center justify-center text-red-500 bg-red-50 hover:bg-red-100 rounded-full transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
            
            <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed">{spec.description}</p>
            
            <div className="space-y-3 bg-[#f8f8f8] p-4 rounded-[20px] text-sm">
              <div className="flex items-start gap-2">
                <span className="text-gray-400 font-bold min-w-[60px]">الأيام:</span>
                <span className="text-gray-700 font-medium">{spec.availableDays.map(d => DAYS_MAP[d]).join('، ')}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-gray-400 font-bold min-w-[60px]">المرضى:</span>
                <span className="text-gray-700 font-medium">{spec.maxPerSlot} لكل موعد</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[32px] shadow-[0_8px_30px_rgba(0,0,0,0.12)] w-full max-w-2xl max-h-[90vh] overflow-y-auto hide-scrollbar">
            <div className="flex justify-between items-center p-8 border-b border-gray-100 sticky top-0 bg-white z-10">
              <h2 className="text-xl font-bold text-gray-800">
                {editingId ? 'تعديل تخصص' : 'إضافة تخصص جديد'}
              </h2>
              <button onClick={handleCloseModal} className="w-10 h-10 flex items-center justify-center text-gray-400 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">اسم التخصص</label>
                <input type="text" className="w-full bg-[#f8f8f8] rounded-[20px] px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm" value={name} onChange={e => setName(e.target.value)} required />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">الوصف</label>
                <textarea className="w-full bg-[#f8f8f8] rounded-[20px] px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm min-h-[100px]" value={description} onChange={e => setDescription(e.target.value)} required />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">أيام الدوام</label>
                <div className="flex flex-wrap gap-2">
                  {DAYS_MAP.map((day, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => toggleDay(index)}
                      className={`px-4 py-2 rounded-[16px] font-bold text-sm transition-all ${
                        availableDays.includes(index) 
                          ? 'bg-primary text-white shadow-md' 
                          : 'bg-[#f8f8f8] text-gray-500 hover:bg-gray-100'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">الأوقات المتاحة (مفصولة بفاصلة)</label>
                <input type="text" className="w-full bg-[#f8f8f8] rounded-[20px] px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm" value={timesStr} onChange={e => setTimesStr(e.target.value)} dir="ltr" required placeholder="09:00, 09:30, 10:00" />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">الحد الأقصى للمرضى في كل وقت</label>
                <input type="number" className="w-full bg-[#f8f8f8] rounded-[20px] px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm" value={maxPerSlot} onChange={e => setMaxPerSlot(Number(e.target.value))} required min="1" />
              </div>

              <div className="flex gap-3 pt-6">
                <button type="submit" className="flex-1 bg-primary text-white py-4 rounded-[20px] font-bold text-sm shadow-[0_4px_12px_rgba(232,114,74,0.3)] hover:opacity-90 transition-all flex items-center justify-center">
                  <Save className="ml-2" size={20} />
                  حفظ
                </button>
                <button type="button" onClick={handleCloseModal} className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-[20px] font-bold text-sm hover:bg-gray-200 transition-colors">
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
