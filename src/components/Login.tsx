import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Heart, Lock } from 'lucide-react';

interface LoginProps {
  onSuccess: () => void;
}

export default function Login({ onSuccess }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;

    setLoading(true);
    setError('');

    const { data, error: queryError } = await supabase
      .from('access_control')
      .select('id')
      .eq('username', username.trim())
      .eq('password', password.trim())
      .maybeSingle();

    setLoading(false);

    if (queryError || !data) {
      setError('Those details don\'t match. Try again.');
      return;
    }

    localStorage.setItem('am_session', 'active');
    onSuccess();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F4EF] px-4">
      <div className="w-full max-w-sm">
        {/* Logo mark */}
        <div className="flex flex-col items-center mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-serif text-3xl tracking-widest text-[#2C2C2C]">A</span>
            <Heart
              size={16}
              className="text-[#C9A98A] fill-[#C9A98A] mt-0.5"
              strokeWidth={0}
            />
            <span className="font-serif text-3xl tracking-widest text-[#2C2C2C]">M</span>
          </div>
          <p className="text-[#9A8F85] text-xs tracking-[0.25em] uppercase font-light">
            Private Archive
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-[0_4px_40px_rgba(0,0,0,0.06)] px-8 py-10">
          <div className="flex items-center justify-center mb-7">
            <Lock size={18} className="text-[#C9A98A]" strokeWidth={1.5} />
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] tracking-[0.2em] uppercase text-[#9A8F85] font-medium">
                Name
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="off"
                className="w-full border-b border-[#E8E2DA] bg-transparent py-2.5 text-[#2C2C2C] text-sm font-light focus:outline-none focus:border-[#C9A98A] transition-colors duration-200 placeholder:text-[#C8BFB6]"
                placeholder="Your name"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] tracking-[0.2em] uppercase text-[#9A8F85] font-medium">
                Passphrase
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border-b border-[#E8E2DA] bg-transparent py-2.5 text-[#2C2C2C] text-sm font-light focus:outline-none focus:border-[#C9A98A] transition-colors duration-200 placeholder:text-[#C8BFB6]"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="text-[#B85C5C] text-xs text-center font-light">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 bg-[#2C2C2C] text-white text-xs tracking-[0.2em] uppercase font-medium rounded-xl hover:bg-[#1a1a1a] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Checking...' : 'Enter'}
            </button>
          </form>
        </div>

        <p className="text-center text-[#C8BFB6] text-[10px] tracking-widest mt-8 uppercase">
          Just for us
        </p>
      </div>
    </div>
  );
}
