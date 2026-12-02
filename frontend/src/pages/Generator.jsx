import { useEffect, useMemo, useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Loader from '../components/ui/Loader';
import Select from '../components/ui/Select';
import ScriptResult from '../components/scripts/ScriptResult';
import { AUDIENCES, CATEGORIES, DURATIONS, LANGUAGES, TONES } from '../constants/options';
import { useAuth } from '../hooks/useAuth';
import { generateScript, saveScript } from '../services/scriptService';

const empty = {
  topic: '',
  category: '',
  language: '',
  tone: '',
  duration: '',
  audience: '',
  keywords: '',
};

export default function Generator() {
  const { user } = useAuth();
  const defaults = useMemo(
    () => ({
      ...empty,
      language: user?.settings?.defaultLanguage || '',
      tone: user?.settings?.defaultTone || '',
      duration: user?.settings?.defaultDuration || '',
      audience: user?.settings?.defaultAudience || '',
    }),
    [user]
  );
  const [form, setForm] = useState(defaults);
  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      language: prev.language || user?.settings?.defaultLanguage || '',
      tone: prev.tone || user?.settings?.defaultTone || '',
      duration: prev.duration || user?.settings?.defaultDuration || '',
      audience: prev.audience || user?.settings?.defaultAudience || '',
    }));
  }, [user]);

  const [errors, setErrors] = useState({});
  const [script, setScript] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const validate = () => {
    const next = {};
    if (!form.topic.trim() || form.topic.trim().length < 3) next.topic = 'Enter a topic (min 3 characters).';
    if (!form.category) next.category = 'Select a category.';
    if (!form.language) next.language = 'Select a language.';
    if (!form.tone) next.tone = 'Select a tone.';
    if (!form.duration) next.duration = 'Select a duration.';
    if (!form.audience) next.audience = 'Select an audience.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const generate = async () => {
    if (!validate()) return;
    setError('');
    setLoading(true);
    try {
      const { data } = await generateScript(form);
      setScript(data.script);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const save = async () => {
    if (!script) return;
    setSaving(true);
    setError('');
    try {
      const { data } = await saveScript({ id: script.id });
      setScript(data.script);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold">Script Generator</h1>
        <p className="mt-1 text-sm text-slate-400">Describe the Reel. Gemini writes the spoken script, caption, and hashtags.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Card>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              className="sm:col-span-2"
              label="Topic"
              placeholder="e.g. 5 morning habits for founders"
              value={form.topic}
              error={errors.topic}
              onChange={(e) => setField('topic', e.target.value)}
            />
            <Select label="Content Category" options={CATEGORIES} value={form.category} error={errors.category} onChange={(e) => setField('category', e.target.value)} />
            <Select label="Language" options={LANGUAGES} value={form.language} error={errors.language} onChange={(e) => setField('language', e.target.value)} />
            <Select label="Tone" options={TONES} value={form.tone} error={errors.tone} onChange={(e) => setField('tone', e.target.value)} />
            <Select label="Video Duration" options={DURATIONS} value={form.duration} error={errors.duration} onChange={(e) => setField('duration', e.target.value)} />
            <Select label="Target Audience" options={AUDIENCES} value={form.audience} error={errors.audience} onChange={(e) => setField('audience', e.target.value)} />
            <Input
              className="sm:col-span-2"
              label="Keywords (optional)"
              placeholder="consistency, dopamine, calendar"
              value={form.keywords}
              onChange={(e) => setField('keywords', e.target.value)}
            />
          </div>
          <Button className="mt-5 w-full" loading={loading} onClick={generate}>
            Generate Script
          </Button>
        </Card>

        <div>
          {error ? <p className="mb-4 rounded-xl bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p> : null}
          {loading ? <Loader /> : null}
          {!loading && script ? (
            <ScriptResult script={script} onRegenerate={generate} onSave={save} saving={saving} regenerating={loading} />
          ) : null}
          {!loading && !script && !error ? (
            <div className="rounded-2xl border border-dashed border-white/12 bg-[#12121c] p-10 text-center text-slate-400">
              Your Reel package will appear here — hook, script, caption, CTA, and hashtags.
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
