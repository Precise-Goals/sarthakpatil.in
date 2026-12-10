export default function SectionHead({ index, eyebrow, title, accent, children }) {
  return (
    <div className="section-head">
      <p className="eyebrow reveal">
        <span style={{ color: 'var(--fg)' }}>{index}</span> — {eyebrow}
      </p>
      <h2 className="display">
        <span className="mask-line"><span>{title}</span></span>
        {accent && (
          <span className="mask-line">
            <span className="serif" style={{ '--d': '120ms', color: 'var(--fg-2)' }}>{accent}</span>
          </span>
        )}
      </h2>
      {children && <p className="reveal" style={{ '--d': '200ms' }}>{children}</p>}
    </div>
  );
}
