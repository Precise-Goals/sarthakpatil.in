function Words({ text, base = 0, className }) {
  return text.split(' ').map((w, i) => (
    <span key={i} className="mw">
      <span className={className} style={{ '--d': `${base + i * 70}ms` }}>{w}</span>{' '}
    </span>
  ));
}

export default function SectionHead({ index, eyebrow, title, accent, children }) {
  const n = title.split(' ').length;
  return (
    <div className="section-head">
      <p className="eyebrow reveal">
        <span style={{ color: 'var(--fg)' }}>{index}</span> — <span data-inview data-scramble>{eyebrow}</span>
      </p>
      <h2 className="display split" data-inview>
        <span className="split-line"><Words text={title} /></span>
        {accent && (
          <span className="split-line" style={{ color: 'var(--fg-2)' }}>
            <Words text={accent} base={n * 70 + 60} className="serif" />
          </span>
        )}
      </h2>
      {children && <p className="reveal" style={{ '--d': '200ms' }}>{children}</p>}
    </div>
  );
}
