import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import EnquiryForm from './EnquiryForm';
import FeaturedCarousel from './FeaturedCarousel';
import Parallax from './Parallax';
import RangeSection from './RangeSection';

const yes = (v, d = true) => (v === undefined || v === '' ? d : v === 'yes' || v === true);
const isExternal = (u) => /^https?:\/\//i.test(u || '');

function Head({ s }) {
  if (!s.title && !s.subtitle) return null;
  return (
    <div className={`head ${s.align === 'center' ? 'center' : ''}`}>
      {s.title ? <h2>{s.title}</h2> : null}
      {s.subtitle ? <p className="sub">{s.subtitle}</p> : null}
    </div>
  );
}

function Hero({ s, site, enquiryId }) {
  const copy = (
    <div className="ht">
      {s.tagline ? <p className="tag">{s.tagline}</p> : null}
      <h1>{s.title}</h1>
      {s.arabic ? <p className="ar" lang="ar" dir="rtl">{s.arabic}</p> : null}
      {s.lede ? <p className="sub lede">{s.lede}</p> : null}
      <div className="btns">
        {s.primaryLabel ? <Link className="btn btn-a" href={`#${enquiryId}`}>{s.primaryLabel}</Link> : null}
        {s.secondaryLabel ? (
          <a className="btn btn-o" href={s.secondaryLink || site.amazonStore || '#'} target="_blank" rel="noopener">{s.secondaryLabel}</a>
        ) : null}
      </div>
    </div>
  );

  if (s.layout === 'banner') {
    const wide = s.wideImage || s.desktopImage || s.mobileImage || '';
    const desk = s.desktopImage || s.wideImage || s.mobileImage || '';
    const mob = s.mobileImage || s.desktopImage || s.wideImage || '';
    let media = null;
    if (wide || desk || mob) {
      const { props: { srcSet: wideSrcSet } } = getImageProps({
        src: wide,
        alt: s.imageAlt || s.title || site.name || '',
        width: 1920,
        height: 960,
        sizes: '100vw',
        unoptimized: isExternal(wide),
        priority: true,
      });
      const { props: { srcSet: deskSrcSet } } = getImageProps({
        src: desk,
        alt: s.imageAlt || s.title || site.name || '',
        width: 1440,
        height: 820,
        sizes: '100vw',
        unoptimized: isExternal(desk),
        priority: true,
      });
      const { props: mobProps } = getImageProps({
        src: mob,
        alt: s.imageAlt || s.title || site.name || '',
        width: 900,
        height: 750,
        sizes: '100vw',
        unoptimized: isExternal(mob),
        priority: true,
      });
      media = (
        <div className="hero-media">
          <picture>
            {wide ? <source media="(min-width: 1200px)" srcSet={wideSrcSet} /> : null}
            {desk ? <source media="(min-width: 880px)" srcSet={deskSrcSet} /> : null}
            <img {...mobProps} alt={s.imageAlt || s.title || site.name || ''} style={undefined} />
          </picture>
        </div>
      );
    }
    return (
      <div className="wrap hero hero-banner">
        {copy}
        {media}
      </div>
    );
  }

  const imgs = (s.images || []).filter((i) => i && i.src);
  const showImgs = s.layout !== 'text-only' && imgs.length > 0;
  return (
    <div className={`wrap hero hero-${s.layout || 'text-left'}`}>
      {copy}
      {showImgs ? (
        <div className="shelf" style={{ height: `clamp(240px, 36vw, ${Number(s.imageHeight) || 440}px)` }}>
          {imgs.map((im, i) => (
            <div className="hs" key={i} style={{ height: `${Number(im.height) || 80}%` }}>
              <img src={im.src} alt="" data-depth={(-0.03 - (i % 3) * 0.02).toFixed(2)} />
              <i />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Facts({ s }) {
  return (
    <div className="wrap">
      <div className={`facts facts-${s.layout || 'row'}`}>
        {(s.items || []).map((f, i) => (
          <div key={i}><b>{f.value}</b><span>{f.label}</span></div>
        ))}
      </div>
    </div>
  );
}

function Featured({ s }) {
  return <FeaturedCarousel slides={s.slides || []} />;
}

function Categories({ s, site }) {
  if (s.layout === 'tiles') {
    const parseSizes = (v) =>
      Array.isArray(v)
        ? v.filter(Boolean)
        : String(v || '').split(',').map((x) => x.trim()).filter(Boolean);
    const linkLabel = s.linkLabel || 'View range';
    return (
      <div className="wrap">
        <div className={`cat-head ${s.align === 'center' ? 'center' : ''}`}>
          <div>
            {s.eyebrow ? <p className="tag">{s.eyebrow}</p> : null}
            {s.title ? <h2>{s.title}</h2> : null}
            {s.subtitle ? <p className="sub">{s.subtitle}</p> : null}
          </div>
          {s.ctaLabel ? (
            <a className="btn btn-o" href={s.ctaLink || site.amazonStore || '#'} target="_blank" rel="noopener">{s.ctaLabel}</a>
          ) : null}
        </div>
        <div className="cg-tiles">
          {(s.items || []).map((c, i) => {
            const tags = parseSizes(c.sizes);
            const href = c.link || '#range';
            const external = isExternal(href);
            const inner = (
              <>
                <div className="cat-img">
                  {c.image ? (
                    <Image
                      src={c.image}
                      alt={c.name || ''}
                      width={400}
                      height={300}
                      unoptimized={isExternal(c.image)}
                    />
                  ) : (
                    <span className="ph" aria-hidden="true">{(c.name || '').slice(0, 1)}</span>
                  )}
                </div>
                <div className="cat-body">
                  <b>{c.name}</b>
                  {c.desc ? <p className="cat-desc">{c.desc}</p> : null}
                  {tags.length > 0 ? (
                    <div className="cat-tags">
                      {tags.map((t, j) => <span key={j}>{t}</span>)}
                    </div>
                  ) : null}
                  {linkLabel ? <em>{linkLabel} <span aria-hidden="true">→</span></em> : null}
                </div>
              </>
            );
            return external ? (
              <a className="cat-tile" key={i} href={href} target="_blank" rel="noopener">{inner}</a>
            ) : (
              <Link className="cat-tile" key={i} href={href}>{inner}</Link>
            );
          })}
        </div>
      </div>
    );
  }
  return (
    <div className="wrap">
      <Head s={s} />
      <div className={`cg cg-${s.layout || 'cards'}`}>
        {(s.items || []).map((c, i) => {
          const inner = (
            <>
              {s.layout !== 'text' ? (c.image ? <img src={c.image} alt="" loading="lazy" /> : <span className="ph" aria-hidden="true">{(c.name || '').slice(0, 1)}</span>) : null}
              <div><b>{c.name}</b>{c.desc ? <span>{c.desc}</span> : null}</div>
            </>
          );
          return c.link ? (
            <a className="cat" key={i} href={c.link} target="_blank" rel="noopener">{inner}</a>
          ) : (
            <div className="cat" key={i}>{inner}</div>
          );
        })}
      </div>
    </div>
  );
}

function Products({ s }) {
  return <RangeSection s={s} />;
}

const VALUE_ICONS = {
  spray: (
    <svg viewBox="0 0 48 48" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 16h10v6l4 4v16a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2V26l4-4z" />
      <path d="M18 16v-4h12l4 3h-6" />
      <path d="M36 10l4-2M36 14h5M36 18l4 2" />
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 48 48" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="7" y="7" width="15" height="15" rx="3" />
      <rect x="26" y="7" width="15" height="15" rx="3" />
      <rect x="7" y="26" width="15" height="15" rx="3" />
      <rect x="26" y="26" width="15" height="15" rx="3" />
    </svg>
  ),
  buildings: (
    <svg viewBox="0 0 48 48" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 40V24a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v16z" />
      <path d="M22 40V16a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v24z" />
      <path d="M12 21v-4h2v4M28 12V8h6v4M6 40h36" />
    </svg>
  ),
  box: (
    <svg viewBox="0 0 48 48" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 6l16 8v20l-16 8-16-8V14z" />
      <path d="M8 14l16 8 16-8M24 22v20" />
    </svg>
  ),
};

function About({ s }) {
  const btnHref = s.buttonLink || '#range';
  const ext = isExternal(btnHref);
  return (
    <div className="wrap">
      <div className="inc-story">
        <div className="ps-img">
          {s.image ? (
            <Image
              src={s.image}
              alt={s.imageAlt || s.title || 'About Incleen'}
              width={720}
              height={540}
              unoptimized={isExternal(s.image)}
            />
          ) : null}
        </div>
        <div className="ps-txt">
          {s.tag ? <p className="tag">{s.tag}</p> : null}
          {s.title ? <h2>{s.title}</h2> : null}
          {s.body ? <p>{s.body}</p> : null}
          {s.buttonLabel ? (
            ext ? (
              <a className="btn btn-a" href={btnHref} target="_blank" rel="noopener">{s.buttonLabel}</a>
            ) : (
              <Link className="btn btn-a" href={btnHref}>{s.buttonLabel}</Link>
            )
          ) : null}
        </div>
      </div>
      {(s.values || []).length > 0 ? (
        <div className="inc-vals">
          {s.values.map((v, i) => (
            <div className="pv" key={i}>
              <span className="pi">{VALUE_ICONS[v.icon] || VALUE_ICONS.spray}</span>
              <b>{v.title}</b>
              {v.text ? <p>{v.text}</p> : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Lists({ s }) {
  const L = (items) => (
    <ul className="ls">
      {(items || []).map((it, i) => (
        <li key={i}><b>{it.title}</b>{it.text ? <span>{it.text}</span> : null}</li>
      ))}
    </ul>
  );
  return (
    <div className="wrap">
      <Head s={s} />
      <div className={`lists lists-${s.layout || 'two-column'}`}>
        <div>{s.leftTitle ? <h3>{s.leftTitle}</h3> : null}{L(s.leftItems)}</div>
        <div>{s.rightTitle ? <h3>{s.rightTitle}</h3> : null}{L(s.rightItems)}</div>
      </div>
    </div>
  );
}

function Text({ s }) {
  const paras = String(s.body || '').split(/\n\s*\n/).filter((p) => p.trim());
  const side = s.layout !== 'single' && (s.side || []).length > 0;
  return (
    <div className="wrap">
      <Head s={{ ...s, subtitle: '' }} />
      <div className={`txt ${side ? 'txt-side' : ''}`}>
        <div className="prose">{paras.map((p, i) => <p key={i}>{p}</p>)}</div>
        {side ? (
          <dl className="side">
            {s.side.map((r, i) => (<div key={i}><dt>{r.label}</dt><dd>{r.value}</dd></div>))}
          </dl>
        ) : null}
      </div>
    </div>
  );
}

function Table({ s }) {
  return (
    <div className="wrap">
      <Head s={s} />
      <div className="tbl">
        {(s.rows || []).map((r, i) => (
          <div className="tr" key={i}>
            <span className="tc">{r.code}</span>
            <span className="tn">{r.name}</span>
            <span className="tv">{r.variant}</span>
            <span className="ts">{r.size}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Cta({ s, site }) {
  return (
    <div className="wrap">
      <div className={`cta cta-${s.layout || 'boxed'}`}>
        <div>{s.title ? <h2>{s.title}</h2> : null}{s.subtitle ? <p className="sub">{s.subtitle}</p> : null}</div>
        {s.buttonLabel ? (
          <a className="btn btn-a" href={s.buttonLink || site.amazonStore || '#'} target="_blank" rel="noopener">{s.buttonLabel}</a>
        ) : null}
      </div>
    </div>
  );
}

function Enquiry({ s, site }) {
  const c = site.contact || {};
  const hasContact = Boolean(c.whatsappDisplay || c.email || c.deliveryNote);
  return (
    <div className={`wrap enq enq-${s.layout || 'split'}`}>
      <div>
        <h2>{s.title}</h2>
        {s.subtitle ? <p className="sub">{s.subtitle}</p> : null}
        {hasContact ? (
          <div className="contact">
            {c.whatsappDisplay ? <div><b>WhatsApp</b><span>{c.whatsappDisplay}</span></div> : null}
            {c.email ? <div><b>Email</b><span>{c.email}</span></div> : null}
            {c.deliveryNote ? <div><b>Delivery</b><span>{c.deliveryNote}</span></div> : null}
          </div>
        ) : null}
      </div>
      <EnquiryForm brand={site.brand} brandName={site.name} whatsapp={c.whatsapp} section={s} />
    </div>
  );
}

const RENDER = { hero: Hero, facts: Facts, featured: Featured, categories: Categories, products: Products, about: About, lists: Lists, text: Text, table: Table, cta: Cta, enquiry: Enquiry };

export default function Site({ site, preview = false }) {
  const t = site.theme || {};
  const fontVar = t.font === 'Manrope' || !t.font ? 'var(--font-manrope)' : `'${t.font}'`;
  const style = {
    '--a': t.accent, '--a2': t.accentDark, '--tint': t.tint, '--ink': t.ink, '--body': t.body,
    '--f': `${fontVar}, system-ui, sans-serif`, '--hw': t.headingWeight || 700,
    '--r': `${Number(t.radius ?? 18)}px`,
    '--btnr': t.buttonShape === 'square' ? '3px' : t.buttonShape === 'rounded' ? '10px' : '999px',
    '--max': `${Number(t.maxWidth) || 1200}px`,
  };
  const sections = (site.sections || []).filter((s) => s.visible !== false);
  const enq = sections.find((s) => s.type === 'enquiry');
  const enquiryId = enq ? enq.anchor || enq.id : 'enquiry';
  const menu = sections.filter((s) => yes(s.inMenu, false) && s.anchor);
  const nav = site.nav || {};
  return (
    <div className="site" style={style}>
      {yes(nav.show) ? (
        <nav className={`nav ${yes(nav.sticky) ? 'sticky' : ''}`}>
          <div className="wrap nv">
            <Link href="#top" aria-label={site.name}>
              {site.logo ? (
                <Image
                  src={site.logo}
                  alt={site.name}
                  width={120}
                  height={Number(site.logoHeight) || 30}
                  style={{ height: `${site.logoHeight || 30}px`, width: 'auto' }}
                  unoptimized={isExternal(site.logo)}
                  priority
                />
              ) : (
                <b className="wordmark">{site.name}</b>
              )}
            </Link>
            <div className="nl">
              {menu.map((m) => (<Link key={m.id} href={`#${m.anchor}`}>{m.menuLabel || m.title || m.anchor}</Link>))}
              {nav.amazonLabel && site.amazonStore ? <a href={site.amazonStore} target="_blank" rel="noopener">{nav.amazonLabel}</a> : null}
              {nav.cta ? <Link className="btn btn-a" href={`#${enquiryId}`}>{nav.cta}</Link> : null}
            </div>
          </div>
        </nav>
      ) : null}
      <main id="top">
        {sections.map((s) => {
          const C = RENDER[s.type];
          if (!C) return null;
          return (
            <section
              key={s.id}
              id={s.anchor || s.id}
              className={`band t-${s.type}${s.type === 'hero' && s.layout === 'banner' ? ' t-hero-banner' : ''} bg-${s.background || 'white'} pad-${s.padding || 'normal'}`}
              aria-label={s.ariaLabel || undefined}
              aria-roledescription={s.type === 'featured' ? 'carousel' : undefined}
            >
              <C s={s} site={site} enquiryId={enquiryId} />
            </section>
          );
        })}
      </main>
      <footer className="foot">
        <div className="wrap ft">
          {site.logo ? (
            <Image
              src={site.logo}
              alt={site.name}
              width={100}
              height={Math.max(20, (site.logoHeight || 30) - 6)}
              style={{ height: `${Math.max(20, (site.logoHeight || 30) - 6)}px`, width: 'auto' }}
              unoptimized={isExternal(site.logo)}
            />
          ) : (
            <b>{site.name}</b>
          )}
          {site.footer?.text ? <span>{site.footer.text}</span> : null}
          {yes(site.footer?.showAmazon) && site.amazonStore ? <a href={site.amazonStore} target="_blank" rel="noopener">Amazon.ae store</a> : null}
          {site.contact?.whatsappDisplay ? <span>WhatsApp {site.contact.whatsappDisplay}</span> : null}
        </div>
      </footer>
      {!preview ? <Parallax /> : null}
    </div>
  );
}
