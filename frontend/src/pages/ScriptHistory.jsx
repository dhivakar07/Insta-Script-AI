import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import { deleteScript, fetchHistory } from '../services/scriptService';

export default function ScriptHistory() {
  const [scripts, setScripts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHistory(false)
      .then(({ data }) => setScripts(data.scripts))
      .catch((err) => setError(err.message));
  }, []);

  const remove = async (id) => {
    if (!window.confirm('Delete this script from history?')) return;
    try {
      await deleteScript(id);
      setScripts((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold">Script History</h1>
      {error ? <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
      {scripts.length ? (
        <div className="space-y-3">
          {scripts.map((script) => (
            <Card key={script.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-slate-400">{new Date(script.createdAt).toLocaleString()} · {script.language} · {script.tone}</p>
                <h3 className="mt-1 font-semibold">{script.topic}</h3>
                <p className="line-clamp-2 text-sm text-slate-400">{script.hook}</p>
              </div>
              <div className="flex gap-2">
                <Link to={`/app/history/${script.id}`}>
                  <Button variant="secondary">View</Button>
                </Link>
                <Button variant="danger" onClick={() => remove(script.id)}>Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState title="No history yet" description="Every generation is stored here so you can reopen or delete it later." />
      )}
    </div>
  );
}
