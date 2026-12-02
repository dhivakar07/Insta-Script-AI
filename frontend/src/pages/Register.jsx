import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.password) {
      setError('All fields are required.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      await register(form);
      navigate('/app', { replace: true });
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
          <h2 className="text-4xl font-extrabold leading-tight">Create scroll-stopping Reels without staring at a blank page.</h2>
          <p className="mt-4 max-w-md text-white/80">Join and start generating production-ready Instagram scripts with Gemini.</p>
        </div>
        <p className="text-sm text-white/70">English · Tamil · Hindi</p>
      </div>
      <div className="flex items-center justify-center bg-[#07070f] px-6 py-12">
        <form onSubmit={onSubmit} className="w-full max-w-md space-y-4">
          <h1 className="text-3xl font-extrabold">Create your account</h1>
          <p className="text-sm text-slate-400">
            Already registered? <Link className="text-fuchsia-300" to="/login">Log in</Link>
          </p>
          {error ? <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Button className="w-full" loading={loading} type="submit">
            Create account
          </Button>
        </form>
      </div>
    </div>
  );
}
