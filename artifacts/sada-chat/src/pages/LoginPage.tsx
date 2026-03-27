import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Eye, EyeOff, Mail, Lock, LogIn, UserPlus } from 'lucide-react';

const Star = ({ x, y, size, opacity }: { x: number; y: number; size: number; opacity: number }) => (
  <div
    className="absolute rounded-full bg-white animate-pulse"
    style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, opacity, animationDuration: `${2 + Math.random() * 3}s` }}
  />
);

const STARS = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: (i * 37.3) % 100,
  y: (i * 59.7) % 100,
  size: (i % 3) + 1,
  opacity: 0.2 + (i % 5) * 0.12,
}));

export default function LoginPage() {
  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !email.includes('@')) {
      setError('الرجاء إدخال بريد إلكتروني صحيح');
      return;
    }
    if (password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    setLoading(true);
    try {
      const result = isSignUp
        ? signUp(email.trim(), password)
        : signIn(email.trim(), password);

      if (result.error) {
        setError(result.error);
        return;
      }
      navigate('/chat', { replace: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden gradient-bg">
      {STARS.map((s) => <Star key={s.id} {...s} />)}

      <div className="relative z-10 w-full max-w-sm px-6 flex flex-col items-center gap-6">
        <div className="text-center">
          <h1
            className="text-6xl font-black text-primary drop-shadow-lg"
            style={{ fontFamily: 'Tajawal, sans-serif' }}
          >
            صدى
          </h1>
          <p className="text-muted-foreground text-sm mt-2">
            {isSignUp ? 'إنشاء حساب جديد' : 'تسجيل الدخول إلى حسابك'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-3">
          <div className="relative">
            <input
              type="email"
              placeholder="البريد الإلكتروني"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              className="w-full bg-card/60 backdrop-blur border border-border rounded-xl px-4 py-3 pr-10 text-right text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              dir="rtl"
              autoComplete="email"
              inputMode="email"
            />
            <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          </div>

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="كلمة المرور (6 أحرف على الأقل)"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              className="w-full bg-card/60 backdrop-blur border border-border rounded-xl px-4 py-3 pr-10 pl-10 text-right text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              dir="rtl"
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
            />
            <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive/30 rounded-xl px-4 py-2 text-destructive text-sm text-right">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl py-3 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-60"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
            ) : isSignUp ? (
              <>
                <UserPlus className="w-4 h-4" />
                <span>إنشاء الحساب</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>تسجيل الدخول</span>
              </>
            )}
          </button>
        </form>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">
            {isSignUp ? 'لديك حساب بالفعل؟' : 'ليس لديك حساب؟'}
          </span>
          <button
            onClick={() => { setIsSignUp((v) => !v); setError(''); setEmail(''); setPassword(''); }}
            className="text-primary font-semibold underline underline-offset-2"
          >
            {isSignUp ? 'تسجيل الدخول' : 'إنشاء حساب'}
          </button>
        </div>

        <p className="text-xs text-muted-foreground/50 text-center">
          بياناتك محفوظة بأمان على هذا الجهاز فقط
        </p>
      </div>
    </div>
  );
}
