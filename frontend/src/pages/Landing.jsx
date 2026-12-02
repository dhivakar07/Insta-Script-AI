import { Link } from 'react-router-dom';
import { Clapperboard, Sparkles, WandSparkles } from 'lucide-react';
import Button from '../components/ui/Button';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#07070f] text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl gradient-bg font-black">IS</span>
          <span className="font-extrabold">InstaScript AI</span>
        </div>
        <div className="flex gap-2">
          <Link to="/login">
            <Button variant="secondary">Log in</Button>
          </Link>
          <Link to="/register">
            <Button>Get started</Button>
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-fuchsia-300">
            AI Instagram Reels Studio
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
            Write viral Reels scripts in <span className="gradient-text">seconds</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-400">
            Generate hooks, full spoken scripts, captions, CTAs, and hashtags tailored to your
            language, tone, and duration — built for creators, brands, and marketers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/register">
              <Button className="px-6 py-3">Start generating</Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary" className="px-6 py-3">
                I already have an account
              </Button>
            </Link>
          </div>
        </div>
        <div className="grid gap-4">
          {[
            { icon: Sparkles, title: 'Full Reel packages', text: 'Hook, intro, main script, ending, CTA, caption, and hashtags.' },
            { icon: WandSparkles, title: 'Creator tools', text: 'Rewrite, shorten, translate, and invent 10 fresh Reel ideas.' },
            { icon: Clapperboard, title: 'Save your library', text: 'History, saved scripts, and one-click TXT downloads.' },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/8 bg-[#12121c] p-5">
              <item.icon className="mb-3 text-fuchsia-300" />
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
