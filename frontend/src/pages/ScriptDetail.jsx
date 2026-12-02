import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../components/ui/Button';
import Loader from '../components/ui/Loader';
import ScriptResult from '../components/scripts/ScriptResult';
import { deleteScript, fetchScript, saveScript } from '../services/scriptService';

export default function ScriptDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [script, setScript] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchScript(id)
      .then(({ data }) => setScript(data.script))
      .catch((err) => setError(err.message));
  }, [id]);

  const save = async () => {
    setSaving(true);
    try {
      const { data } = await saveScript({ id });
      setScript(data.script);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!window.confirm('Delete this script?')) return;
    await deleteScript(id);
    navigate('/app/history');
  };

  if (!script && !error) return <Loader label="Loading script…" />;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link to="/app/history" className="text-sm text-fuchsia-300">← Back to history</Link>
          <h1 className="mt-1 text-3xl font-extrabold">{script?.topic || 'Script'}</h1>
        </div>
        <Button variant="danger" onClick={remove}>Delete</Button>
      </div>
      {error ? <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
      {script ? <ScriptResult script={script} onSave={save} saving={saving} /> : null}
    </div>
  );
}
