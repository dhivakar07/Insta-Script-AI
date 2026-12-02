import { NavLink } from 'react-router-dom';
import {
  Captions,
  Hash,
  History,
  Languages,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  PenLine,
  Scissors,
  Settings,
  Sparkles,
  WandSparkles,
  X,
} from 'lucide-react';

const primary = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/generate', label: 'Script Generator', icon: Sparkles },
  { to: '/app/saved', label: 'Saved Scripts', icon: PenLine },
  { to: '/app/history', label: 'Script History', icon: History },
  { to: '/app/settings', label: 'Settings', icon: Settings },
];

const tools = [
  { to: '/app/tools/hooks', label: 'Hook Generator', icon: WandSparkles },
  { to: '/app/tools/captions', label: 'Caption Generator', icon: Captions },
  { to: '/app/tools/hashtags', label: 'Hashtag Generator', icon: Hash },
  { to: '/app/tools/rewrite', label: 'Script Rewriter', icon: PenLine },
  { to: '/app/tools/shorten', label: 'Script Shortener', icon: Scissors },
  { to: '/app/tools/ideas', label: 'Idea Generator', icon: Lightbulb },
  { to: '/app/tools/translate', label: 'Translator', icon: Languages },
];

function Item({ to, label, icon: Icon, end, onClick }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
          isActive ? 'gradient-bg text-white shadow-lg shadow-fuchsia-500/20' : 'text-slate-300 hover:bg-white/6'
        }`
      }
    >
      <Icon size={18} />
      {label}
    </NavLink>
  );
}

export default function Sidebar({ open, onClose, onLogout, user }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/50 lg:hidden ${open ? 'block' : 'hidden'}`}
        onClick={onClose}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/8 bg-[#0c0c14] p-4 transition-transform lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl gradient-bg text-lg font-black">
              IS
            </span>
            <div>
              <p className="text-sm font-extrabold tracking-tight">InstaScript AI</p>
              <p className="text-[11px] text-slate-400">Reels script studio</p>
            </div>
          </div>
          <button className="rounded-lg p-2 text-slate-400 hover:bg-white/6 lg:hidden" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto pr-1">
          <div className="space-y-1">
            {primary.map((item) => (
              <Item key={item.to} {...item} onClick={onClose} />
            ))}
          </div>
          <div>
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              AI Tools
            </p>
            <div className="space-y-1">
              {tools.map((item) => (
                <Item key={item.to} {...item} onClick={onClose} />
              ))}
            </div>
          </div>
        </nav>

        <div className="mt-4 rounded-2xl border border-white/8 bg-white/4 p-3">
          <p className="truncate text-sm font-semibold">{user?.name}</p>
          <p className="truncate text-xs text-slate-400">{user?.email}</p>
          <button
            onClick={onLogout}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-white/6 py-2 text-sm text-slate-300 hover:bg-white/10"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}
