import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Sidebar from './Sidebar';
import { useAuth } from '../../hooks/useAuth';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#07070f] lg:flex">
      <Sidebar open={open} onClose={() => setOpen(false)} onLogout={handleLogout} user={user} />
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/8 bg-[#07070f]/80 px-4 py-3 backdrop-blur lg:px-8">
          <button
            className="rounded-xl p-2 text-slate-200 hover:bg-white/6 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
          <p className="hidden text-sm text-slate-400 lg:block">Create scroll-stopping Instagram Reels in minutes.</p>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">{user?.name}</p>
              <p className="text-xs text-slate-400">Creator workspace</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-bg text-sm font-bold">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
          </div>
        </header>
        <main className="px-4 py-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
