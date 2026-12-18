'use client';
import { useState } from 'react';
import Image from 'next/image';

const isExternal = (u) => /^https?:\/\//i.test(u || '');

export default function RangeSection({ s }) {
  const [expanded, setExpanded] = useState(false);
  const items = s.items || [];
  const collapsible = s.collapsible !== false && items.length > 12;
  const isShort = collapsible && !expanded;

  return (
    <div className="wrap">
      {s.title || s.subtitle ? (
        <div className={`head ${s.align === 'center' ? 'center' : ''}`}>
          {s.title ? <h2>{s.title}</h2> : null}
          {s.subtitle ? <p className="sub">{s.subtitle}</p> : null}
        </div>
      ) : null}

      <div
        className={`rg card-${s.cardStyle || 'plain'}${isShort ? ' short' : ''}`}
        id="rgrid"
        style={{ '--cols': s.layout || '4' }}
      >
        {items.map((p, i) => (
          <a
            className="card"
            key={i}
            href={p.link || '#'}
            target={p.link ? '_blank' : undefined}
            rel={p.link ? 'noopener' : undefined}
          >
            <div className="shot">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={p.alt || p.name}
                  width={240}
                  height={180}
                  style={{ width: 'auto', height: 'auto', maxHeight: '92%', maxWidth: '90%' }}
                  unoptimized={isExternal(p.image)}
                />
              ) : null}
              <i />
            </div>
            {p.code ? <small className="code">{p.code}</small> : null}
            <b>{p.name}</b>
            {p.size ? <span>{p.size}</span> : null}
            {p.link && s.linkLabel ? <em>{s.linkLabel}</em> : null}
          </a>
        ))}
      </div>

      {isShort ? (
        <div className="more-wrap">
          <button type="button" className="btn btn-o" onClick={() => setExpanded(true)}>
            Show all products
          </button>
        </div>
      ) : null}

      {s.note ? <p className="note">{s.note}</p> : null}
    </div>
  );
}
