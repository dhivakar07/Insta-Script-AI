import { useState } from 'react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Loader from '../../components/ui/Loader';
import Select from '../../components/ui/Select';
import ScriptResult from '../../components/scripts/ScriptResult';
import { LANGUAGES } from '../../constants/options';
import { translateScript } from '../../services/toolService';

export default function Translator() {
  const [form, setForm] = useState({
    targetLanguage: 'Tamil',
    hook: '',
    introduction: '',
    script: '',
    ending: '',
    cta: '',
    caption: '',
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const run = async (event) => {
    event.preventDefault();
    if (!form.script && !form.hook) {
      setError('Paste a hook or script to translate.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const { data } = await translateScript(form);
      setResult({ ...data.result, topic: `Translated to ${form.targetLanguage}`, hashtags: data.result.hashtags || [] });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold">Language Translator</h1>
      <Card>
        <form onSubmit={run} className="grid gap-4">
          <Select label="Translate into" options={LANGUAGES} value={form.targetLanguage} onChange={(e) => setForm({ ...form, targetLanguage: e.target.value })} />
          <Input label="Hook" value={form.hook} onChange={(e) => setForm({ ...form, hook: e.target.value })} />
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-300">Main script</span>
            <textarea
              className="min-h-32 w-full rounded-xl border border-white/10 bg-[#0d0d16] px-3.5 py-2.5 text-sm outline-none focus:border-fuchsia-400/60"
              value={form.script}
              onChange={(e) => setForm({ ...form, script: e.target.value })}
            />
          </label>
          <Input label="Caption" value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} />
          <Button loading={loading} type="submit">Translate</Button>
        </form>
      </Card>
      {error ? <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
      {loading ? <Loader /> : null}
      {result && !loading ? <ScriptResult script={result} /> : null}
    </div>
  );
}
