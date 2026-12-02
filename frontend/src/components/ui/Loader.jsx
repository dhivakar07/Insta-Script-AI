export default function Loader({ label = 'Generating with Gemini…' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/8 bg-[#12121c] px-6 py-12">
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-white/10 border-t-fuchsia-400" />
        <div className="absolute inset-2 animate-pulse rounded-full gradient-bg opacity-70" />
      </div>
      <p className="text-sm font-medium text-slate-300">{label}</p>
    </div>
  );
}
