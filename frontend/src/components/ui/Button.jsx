export default function Button({
  children,
  variant = 'primary',
  className = '',
  loading = false,
  ...props
}) {
  const styles = {
    primary:
      'gradient-bg text-white shadow-lg shadow-fuchsia-500/20 hover:brightness-110',
    secondary:
      'bg-white/8 text-white border border-white/10 hover:bg-white/12',
    ghost: 'text-slate-300 hover:bg-white/6',
    danger: 'bg-rose-500/15 text-rose-300 border border-rose-500/20 hover:bg-rose-500/25',
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      ) : null}
      {children}
    </button>
  );
}
