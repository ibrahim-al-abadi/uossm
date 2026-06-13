import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';

export default function Login() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (password === 'uossm2025') {
      localStorage.setItem('adminAuth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('كلمة المرور غير صحيحة. يرجى المحاولة مرة أخرى.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa] px-4">
      <div className="max-w-md w-full bg-white rounded-[32px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        <div className="text-center mb-8">
          <div className="bg-[#fff5f2] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary shadow-sm">
            <Lock size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">تسجيل الدخول للإدارة</h1>
          <p className="text-sm text-gray-500 mt-2">مستوصف منظمة أوسوم - منبج</p>
        </div>

        {error && (
          <div className="bg-red-50 text-danger p-4 rounded-[20px] mb-6 text-center text-sm font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">كلمة المرور</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#f8f8f8] rounded-[20px] px-4 py-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 text-center shadow-sm"
              placeholder="أدخل كلمة المرور"
              dir="ltr"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-primary text-white py-4 rounded-[20px] text-lg font-bold shadow-[0_4px_12px_rgba(232,114,74,0.3)] hover:opacity-90 transition-all"
          >
            تسجيل الدخول
          </button>
        </form>
      </div>
    </div>
  );
}
