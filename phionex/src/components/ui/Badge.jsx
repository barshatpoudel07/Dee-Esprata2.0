function Badge({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-ember/25 bg-ember/10 px-3 py-1 text-xs font-semibold tracking-wide text-ember ${className}`}
    >
      {children}
    </span>
  );
}

export default Badge;
