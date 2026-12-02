import { useState } from 'react';

export function useClipboard() {
  const [copied, setCopied] = useState('');

  const copy = async (label, text) => {
    await navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 1800);
  };

  return { copied, copy };
}

export function downloadTxt(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function formatFullScript(script) {
  return [
    `Topic: ${script.topic || ''}`,
    `Hook:\n${script.hook || ''}`,
    `Introduction:\n${script.introduction || ''}`,
    `Main Script:\n${script.mainScript || script.script || ''}`,
    `Ending:\n${script.ending || ''}`,
    `CTA:\n${script.cta || ''}`,
    `Caption:\n${script.caption || ''}`,
    `Hashtags:\n${(script.hashtags || []).join(' ')}`,
  ].join('\n\n');
}
