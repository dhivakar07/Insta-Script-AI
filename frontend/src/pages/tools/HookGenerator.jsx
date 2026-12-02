import { useState } from 'react';
import { Copy } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Loader from '../../components/ui/Loader';
import Select from '../../components/ui/Select';
import { AUDIENCES, LANGUAGES, TONES } from '../../constants/options';
import { useClipboard } from '../../hooks/useClipboard';
import { generateHooks } from '../../services/toolService';

export default function HookGenerator() {
  const { copy, copied } = useClipboard();
  const [form, setForm] = useState({ topic: '', language: 'English', tone: 'Friendly', audience: 'General Audience' });
  const [hooks, setHooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const run = async (event) => {
    event.preventDefault();
    if (form.topic.trim().length < 3) {
      setError('Enter a topic.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const { data } = await generateHooks(form);
      setHooks(data.hooks);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold">Hook Generator</h1>
      <Card>
        <form onSubmit={run} className="grid gap-4 sm:grid-cols-2">
          <Input className="sm:col-span-2" label="Topic" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} />
          <Select label="Language" options={LANGUAGES} value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} />
          <Select label="Tone" options={TONES} value={form.tone} onChange={(e) => setForm({ ...form, tone: e.target.value })} />
          <Select className="sm:col-span-2" label="Audience" options={AUDIENCES} value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })} />
          <Button className="sm:col-span-2" loading={loading} type="submit">Generate 10 hooks</Button>
        </form>
      </Card>
      {error ? <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
      {loading ? <Loader /> : null}
      <div className="grid gap-3">
        {hooks.map((hook, index) => (
          <Card key={hook} className="flex items-start justify-between gap-3">
            <p className="text-sm leading-6"><span className="mr-2 text-fuchsia-300">{index + 1}.</span>{hook}</p>
            <Button variant="ghost" onClick={() => copy(String(index), hook)}>
              <Copy size={16} /> {copied === String(index) ? 'Copied' : 'Copy'}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
