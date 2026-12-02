export default function Card({ children, className = '', title, icon: Icon }) {
  return (
    <section className={`rounded-2xl border border-white/8 bg-[#12121c] p-5 shadow-xl shadow-black/20 ${className}`}>
      {(title || Icon) && (
        <div className="mb-4 flex items-center gap-2">
          {Icon ? (
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/6 text-fuchsia-300">
              <Icon size={18} />
            </span>
          ) : null}
          {title ? <h3 className="text-base font-semibold text-white">{title}</h3> : null}
        </div>
      )}
      {children}
    </section>
  );
}
