import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.email || !form.password) {
      setError('Email and password are required.');
      return;
    }
    setLoading(true);
    try {
      await login(form);
      navigate(location.state?.from?.pathname || '/app', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden gradient-bg lg:flex flex-col justify-between p-12 text-white">
        <p className="text-xl font-extrabold">InstaScript AI</p>
        <div>
          <h2 className="text-4xl font-extrabold leading-tight">Your next Reel starts with a stronger hook.</h2>
          <p className="mt-4 max-w-md text-white/80">Log in to generate scripts, captions, and ideas in English, Tamil, and Hindi.</p>
        </div>
        <p className="text-sm text-white/70">Built for creators, agencies, and growing brands.</p>
      </div>
      <div className="flex items-center justify-center bg-[#07070f] px-6 py-12">
        <form onSubmit={onSubmit} className="w-full max-w-md space-y-4">
          <h1 className="text-3xl font-extrabold">Welcome back</h1>
          <p className="text-sm text-slate-400">
            New here? <Link className="text-fuchsia-300" to="/register">Create an account</Link>
          </p>
          {error ? <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Button className="w-full" loading={loading} type="submit">
            Log in
          </Button>
        </form>
      </div>
    </div>
  );
}
