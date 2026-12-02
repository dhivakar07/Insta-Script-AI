import { Copy, Download, RefreshCw, Save, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { downloadTxt, formatFullScript, useClipboard } from '../../hooks/useClipboard';

const blocks = [
  { key: 'hook', title: 'Hook' },
  { key: 'introduction', title: 'Introduction' },
  { key: 'mainScript', title: 'Main Script' },
  { key: 'ending', title: 'Ending' },
  { key: 'cta', title: 'Call To Action' },
  { key: 'caption', title: 'Instagram Caption' },
];

export default function ScriptResult({
  script,
  onRegenerate,
  onSave,
  saving = false,
  regenerating = false,
}) {
  const { copied, copy } = useClipboard();

  if (!script) return null;

  const hashtags = (script.hashtags || []).join(' ');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => copy('full', formatFullScript(script))}>
          <Copy size={16} /> Copy Full Script {copied === 'full' ? '✓' : ''}
        </Button>
        <Button variant="secondary" onClick={() => copy('caption', script.caption || '')}>
          <Copy size={16} /> Copy Caption {copied === 'caption' ? '✓' : ''}
        </Button>
        <Button variant="secondary" onClick={() => copy('hashtags', hashtags)}>
          <Copy size={16} /> Copy Hashtags {copied === 'hashtags' ? '✓' : ''}
        </Button>
        {onRegenerate ? (
          <Button variant="secondary" loading={regenerating} onClick={onRegenerate}>
            <RefreshCw size={16} /> Regenerate
          </Button>
        ) : null}
        {onSave ? (
          <Button variant="secondary" loading={saving} onClick={onSave} disabled={script.isSaved}>
            <Save size={16} /> {script.isSaved ? 'Saved' : 'Save Script'}
          </Button>
        ) : null}
        <Button
          variant="secondary"
          onClick={() =>
            downloadTxt(`${(script.topic || 'reel-script').replace(/\s+/g, '-')}.txt`, formatFullScript(script))
          }
        >
          <Download size={16} /> Download TXT
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {blocks.map((block) => (
          <Card key={block.key} title={block.title} icon={Sparkles} className="min-h-[140px]">
            <p className="whitespace-pre-wrap text-sm leading-6 text-slate-200">
              {script[block.key] || '—'}
            </p>
          </Card>
        ))}
        <Card title="Hashtags" className="lg:col-span-2">
          <div className="flex flex-wrap gap-2">
            {(script.hashtags || []).map((tag) => (
              <span key={tag} className="rounded-full bg-white/6 px-3 py-1 text-xs text-fuchsia-200">
                {tag}
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
