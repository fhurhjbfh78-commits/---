import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) navigate('/chat');
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session) navigate('/chat');
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    if (password.length < 6) {
      toast.error('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }
    setIsLoading(true);
    try {
      if (isRegister) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) {
          if (error.message.includes('already registered') || error.message.includes('already been registered')) {
            toast.error('هذا الايميل مسجل مسبقاً، حاول تسجيل الدخول');
          } else {
            toast.error(error.message);
          }
        } else if (data.session) {
          toast.success('تم إنشاء الحساب بنجاح!');
          navigate('/chat');
        } else {
          const { error: signInErr } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
          if (!signInErr) {
            toast.success('تم إنشاء الحساب بنجاح!');
            navigate('/chat');
          } else {
            toast.success('تم إنشاء الحساب! يرجى تأكيد البريد الإلكتروني ثم تسجيل الدخول.');
          }
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            toast.error('الايميل أو كلمة المرور غير صحيحة');
          } else if (error.message.includes('Email not confirmed')) {
            toast.error('يرجى تأكيد البريد الإلكتروني أولاً');
          } else {
            toast.error(error.message);
          }
        } else {
          navigate('/chat');
        }
      }
    } catch (err: any) {
      toast.error(err.message || 'حدث خطأ، حاول مرة أخرى');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin + '/sada-chat/',
          queryParams: { access_type: 'offline', prompt: 'consent' },
        },
      });
      if (error) toast.error('حدث خطأ في تسجيل الدخول بـ Google');
    } catch (err: any) {
      toast.error(err.message || 'حدث خطأ في تسجيل الدخول بـ Google');
    }
  };

  return (
    <div className="flex h-[100dvh] flex-col items-center justify-center relative overflow-hidden" style={{ background: '#020617' }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 60 }).map((_, i) => (
          <div key={i} className="absolute rounded-full bg-white animate-pulse"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.6 + 0.2,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 2 + 2}s`,
            }}
          />
        ))}
      </div>

      <h1 className="text-6xl font-black mb-1 relative z-10" style={{ fontFamily: 'Tajawal, serif', color: '#fbbf24', textShadow: '0 0 40px rgba(251,191,36,0.5)' }}>
        صدى
      </h1>
      <h2 className="text-base font-bold mb-6 relative z-10" style={{ color: '#94a3b8' }}>
        {isRegister ? 'إنشاء حساب جديد' : 'تسجيل الدخول'}
      </h2>

      <form onSubmit={handleSubmit} className="w-full max-w-xs space-y-3 px-5 relative z-10">
        <div className="flex items-center gap-2.5 px-3 py-3 rounded-xl"
          style={{ background: 'rgba(255,255,255,0.05)', border: '2px solid #fbbf24', backdropFilter: 'blur(10px)' }}>
          <Mail className="w-4 h-4 flex-shrink-0" style={{ color: '#94a3b8' }} />
          <input
            type="email"
            placeholder="الايميل"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-transparent outline-none text-right text-sm min-w-0"
            style={{ color: '#e2e8f0', fontFamily: 'Tajawal, sans-serif' }}
            required
            autoComplete="email"
          />
        </div>

        <div className="flex items-center gap-2.5 px-3 py-3 rounded-xl"
          style={{ background: 'rgba(255,255,255,0.05)', border: '2px solid #fbbf24', backdropFilter: 'blur(10px)' }}>
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="flex-shrink-0">
            {showPassword
              ? <Eye className="w-4 h-4" style={{ color: '#94a3b8' }} />
              : <EyeOff className="w-4 h-4" style={{ color: '#94a3b8' }} />
            }
          </button>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="كلمة المرور (6 أحرف على الأقل)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="flex-1 bg-transparent outline-none text-right text-sm min-w-0"
            style={{ color: '#e2e8f0', fontFamily: 'Tajawal, sans-serif' }}
            required
            autoComplete={isRegister ? 'new-password' : 'current-password'}
          />
          <Lock className="w-4 h-4 flex-shrink-0" style={{ color: '#94a3b8' }} />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 text-base font-bold rounded-xl transition-all active:scale-95 disabled:opacity-60"
          style={{ background: '#fbbf24', color: '#020617', fontFamily: 'Tajawal, sans-serif' }}>
          {isLoading ? '...' : isRegister ? 'إنشاء الحساب' : 'تسجيل الدخول'}
        </button>

        <div className="relative flex items-center gap-3">
          <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.1)' }} />
          <span className="text-[11px]" style={{ color: '#94a3b8' }}>أو سجل عبر</span>
          <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.1)' }} />
        </div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
          style={{ background: 'rgba(255,255,255,0.07)', color: '#e2e8f0', border: '1px solid rgba(255,255,255,0.15)', fontFamily: 'Tajawal, sans-serif' }}>
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
            <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,19.000,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
            <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
            <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
          </svg>
          تسجيل الدخول بـ Google
        </button>

        <p className="text-center text-xs" style={{ color: '#94a3b8', fontFamily: 'Tajawal, sans-serif' }}>
          {isRegister ? 'لديك حساب بالفعل؟' : 'ليس لديك حساب؟'}{' '}
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="underline font-bold"
            style={{ color: '#fbbf24' }}>
            {isRegister ? 'تسجيل الدخول' : 'إنشاء حساب'}
          </button>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
