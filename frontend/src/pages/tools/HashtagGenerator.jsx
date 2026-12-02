import { useState } from 'react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Loader from '../../components/ui/Loader';
import Select from '../../components/ui/Select';
import { CATEGORIES, LANGUAGES } from '../../constants/options';
import { useClipboard } from '../../hooks/useClipboard';
import { generateHashtags } from '../../services/toolService';

export default function HashtagGenerator() {
  const { copy, copied } = useClipboard();
  const [form, setForm] = useState({ topic: '', language: 'English', category: 'Lifestyle' });
  const [hashtags, setHashtags] = useState([]);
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
      const { data } = await generateHashtags(form);
      setHashtags(data.hashtags);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold">Hashtag Generator</h1>
      <Card>
        <form onSubmit={run} className="grid gap-4 sm:grid-cols-2">
          <Input className="sm:col-span-2" label="Topic" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} />
          <Select label="Language" options={LANGUAGES} value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} />
          <Select label="Category" options={CATEGORIES} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <Button className="sm:col-span-2" loading={loading} type="submit">Generate hashtags</Button>
        </form>
      </Card>
      {error ? <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
      {loading ? <Loader /> : null}
      {hashtags.length ? (
        <Card>
          <div className="flex flex-wrap gap-2">
            {hashtags.map((tag) => (
              <span key={tag} className="rounded-full bg-white/6 px-3 py-1 text-sm text-fuchsia-200">{tag}</span>
            ))}
          </div>
          <Button className="mt-4" onClick={() => copy('all', hashtags.join(' '))}>
            {copied === 'all' ? 'Copied' : 'Copy all hashtags'}
          </Button>
        </Card>
      ) : null}
    </div>
  );
}
