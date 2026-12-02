import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clapperboard, History, Sparkles } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import { useAuth } from '../hooks/useAuth';
import { fetchStats } from '../services/scriptService';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ generatedCount: 0, savedCount: 0, recent: [] });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats()
      .then(({ data }) => setStats(data.stats))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-fuchsia-300">Welcome back, {user?.name?.split(' ')[0]}</p>
          <h1 className="text-3xl font-extrabold">Dashboard</h1>
        </div>
        <Link to="/app/generate">
          <Button>
            <Sparkles size={16} /> Quick Generate Script
          </Button>
        </Link>
      </div>

      {error ? <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}

      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Total scripts generated" icon={Sparkles}>
          <p className="text-4xl font-extrabold">{stats.generatedCount}</p>
        </Card>
        <Card title="Saved scripts" icon={Clapperboard}>
          <p className="text-4xl font-extrabold">{stats.savedCount}</p>
        </Card>
        <Card title="Recent drafts" icon={History}>
          <p className="text-4xl font-extrabold">{stats.recent?.length || 0}</p>
        </Card>
      </div>

      <div>
        <h2 className="mb-3 text-lg font-bold">Recent generated scripts</h2>
        {stats.recent?.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {stats.recent.map((script) => (
              <Link key={script.id} to={`/app/history/${script.id}`}>
                <Card className="h-full transition hover:-translate-y-0.5 hover:border-fuchsia-400/30">
                  <p className="text-xs text-fuchsia-300">{script.category} · {script.language}</p>
                  <h3 className="mt-2 font-semibold">{script.topic}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-400">{script.hook}</p>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No scripts yet"
            description="Generate your first Instagram Reel script and it will show up here."
            action={
              <Link to="/app/generate">
                <Button>Generate a script</Button>
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}
