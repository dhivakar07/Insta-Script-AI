export default function Input({ label, error, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      {label ? <span className="mb-1.5 block text-sm font-medium text-slate-300">{label}</span> : null}
      <input
        className={`w-full rounded-xl border bg-[#0d0d16] px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-fuchsia-400/60 ${
          error ? 'border-rose-400/50' : 'border-white/10'
        }`}
        {...props}
      />
      {error ? <span className="mt-1 block text-xs text-rose-300">{error}</span> : null}
    </label>
  );
}
