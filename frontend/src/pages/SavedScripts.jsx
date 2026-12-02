import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import { deleteScript, fetchHistory } from '../services/scriptService';

export default function SavedScripts() {
  const [scripts, setScripts] = useState([]);
  const [error, setError] = useState('');

  const load = () => {
    fetchHistory(true)
      .then(({ data }) => setScripts(data.scripts))
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!window.confirm('Delete this saved script?')) return;
    try {
      await deleteScript(id);
      setScripts((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold">Saved Scripts</h1>
      {error ? <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
      {scripts.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {scripts.map((script) => (
            <Card key={script.id} className="flex flex-col">
              <p className="text-xs text-fuchsia-300">{script.category} · {script.duration}</p>
              <h3 className="mt-2 font-semibold">{script.topic}</h3>
              <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-400">{script.hook}</p>
              <div className="mt-4 flex gap-2">
                <Link to={`/app/history/${script.id}`} className="flex-1">
                  <Button className="w-full" variant="secondary">Open</Button>
                </Link>
                <Button variant="danger" onClick={() => remove(script.id)}>Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          title="Nothing saved yet"
          description="Generate a script and click Save Script to keep it in your library."
          action={
            <Link to="/app/generate">
              <Button>Go to generator</Button>
            </Link>
          }
        />
      )}
    </div>
  );
}
