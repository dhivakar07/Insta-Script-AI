import { useState } from 'react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Loader from '../../components/ui/Loader';
import Select from '../../components/ui/Select';
import ScriptResult from '../../components/scripts/ScriptResult';
import { DURATIONS, LANGUAGES } from '../../constants/options';
import { shortenScript } from '../../services/toolService';

export default function ScriptShortener() {
  const [form, setForm] = useState({ script: '', duration: '15 seconds', language: 'English' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const run = async (event) => {
    event.preventDefault();
    if (form.script.trim().length < 20) {
      setError('Paste a longer script to shorten.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const { data } = await shortenScript(form);
      setResult({ ...data.result, topic: 'Shortened script', hashtags: data.result.hashtags || [] });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold">Script Shortener</h1>
      <Card>
        <form onSubmit={run} className="grid gap-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-300">Long script</span>
            <textarea
              className="min-h-40 w-full rounded-xl border border-white/10 bg-[#0d0d16] px-3.5 py-2.5 text-sm outline-none focus:border-fuchsia-400/60"
              value={form.script}
              onChange={(e) => setForm({ ...form, script: e.target.value })}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <Select label="Target duration" options={DURATIONS} value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
            <Select label="Language" options={LANGUAGES} value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} />
          </div>
          <Button loading={loading} type="submit">Shorten script</Button>
        </form>
      </Card>
      {error ? <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
      {loading ? <Loader /> : null}
      {result && !loading ? <ScriptResult script={result} /> : null}
    </div>
  );
}
