import { useState } from 'react';
import { Copy } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Loader from '../../components/ui/Loader';
import Select from '../../components/ui/Select';
import { CATEGORIES, LANGUAGES, TONES } from '../../constants/options';
import { useClipboard } from '../../hooks/useClipboard';
import { generateCaptions } from '../../services/toolService';

export default function CaptionGenerator() {
  const { copy, copied } = useClipboard();
  const [form, setForm] = useState({ topic: '', language: 'English', tone: 'Friendly', category: 'Lifestyle' });
  const [captions, setCaptions] = useState([]);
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
      const { data } = await generateCaptions(form);
      setCaptions(data.captions);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold">Caption Generator</h1>
      <Card>
        <form onSubmit={run} className="grid gap-4 sm:grid-cols-2">
          <Input className="sm:col-span-2" label="Topic" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} />
          <Select label="Language" options={LANGUAGES} value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} />
          <Select label="Tone" options={TONES} value={form.tone} onChange={(e) => setForm({ ...form, tone: e.target.value })} />
          <Select className="sm:col-span-2" label="Category" options={CATEGORIES} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <Button className="sm:col-span-2" loading={loading} type="submit">Generate captions</Button>
        </form>
      </Card>
      {error ? <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
      {loading ? <Loader /> : null}
      <div className="grid gap-3">
        {captions.map((caption, index) => (
          <Card key={index}>
            <p className="whitespace-pre-wrap text-sm leading-6 text-slate-200">{caption}</p>
            <Button className="mt-3" variant="secondary" onClick={() => copy(String(index), caption)}>
              <Copy size={16} /> {copied === String(index) ? 'Copied' : 'Copy caption'}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
