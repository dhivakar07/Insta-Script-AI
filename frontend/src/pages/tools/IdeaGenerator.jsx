import { useState } from 'react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Loader from '../../components/ui/Loader';
import Select from '../../components/ui/Select';
import { AUDIENCES, CATEGORIES, LANGUAGES } from '../../constants/options';
import { generateIdeas } from '../../services/toolService';

export default function IdeaGenerator() {
  const [form, setForm] = useState({
    topic: '',
    language: 'English',
    category: 'Lifestyle',
    audience: 'General Audience',
  });
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const run = async (event) => {
    event.preventDefault();
    if (form.topic.trim().length < 3) {
      setError('Enter a niche or topic.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const { data } = await generateIdeas(form);
      setIdeas(data.ideas);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold">Content Idea Generator</h1>
      <Card>
        <form onSubmit={run} className="grid gap-4 sm:grid-cols-2">
          <Input className="sm:col-span-2" label="Niche / topic" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} />
          <Select label="Language" options={LANGUAGES} value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} />
          <Select label="Category" options={CATEGORIES} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <Select className="sm:col-span-2" label="Audience" options={AUDIENCES} value={form.audience} onChange={(e) => setForm({ ...form, audience: e.target.value })} />
          <Button className="sm:col-span-2" loading={loading} type="submit">Generate 10 ideas</Button>
        </form>
      </Card>
      {error ? <p className="rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
      {loading ? <Loader /> : null}
      <div className="grid gap-4 md:grid-cols-2">
        {ideas.map((idea, index) => (
          <Card key={`${idea.title}-${index}`}>
            <p className="text-xs text-fuchsia-300">Idea {index + 1}</p>
            <h3 className="mt-1 font-semibold">{idea.title}</h3>
            <p className="mt-2 text-sm text-slate-300"><strong>Hook:</strong> {idea.hook}</p>
            <p className="mt-2 text-sm text-slate-400">{idea.angle}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
